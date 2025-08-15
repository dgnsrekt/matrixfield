export class ErrorHandler {
    constructor() {
        // Error tracking
        this.errors = [];
        this.maxErrors = 100;
        this.errorCounts = new Map();
        this.suppressedErrors = new Set();
        
        // Recovery mechanisms
        this.recoveryCallbacks = new Map();
        this.lastRecoveryAttempt = new Map();
        this.recoveryAttempts = new Map();
        this.maxRecoveryAttempts = 3;
        
        // System health monitoring
        this.systemHealth = {
            webgl: 'unknown',
            performance: 'unknown',
            memory: 'unknown',
            overall: 'unknown'
        };
        
        // Configuration
        this.config = {
            enableConsoleLogging: true,
            enableRecovery: true,
            suppressRepeatedErrors: true,
            suppressionThreshold: 5, // Suppress after 5 identical errors
            reportingInterval: 30000, // Report health every 30 seconds
            memoryThreshold: 100 * 1024 * 1024, // 100MB
            fpsThreshold: 15 // Critical FPS threshold
        };
        
        // Initialize global error handling
        this.setupGlobalHandlers();
        this.startHealthMonitoring();
        
        console.log('ErrorHandler initialized with graceful degradation support');
    }
    
    // Set up global error handlers
    setupGlobalHandlers() {
        // Handle uncaught JavaScript errors
        window.addEventListener('error', (event) => {
            this.handleError('JavaScript Error', event.error || new Error(event.message), {
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                source: 'global'
            });
        });
        
        // Handle unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.handleError('Unhandled Promise Rejection', event.reason, {
                source: 'promise'
            });
        });
        
        // Handle WebGL context loss
        const canvas = document.querySelector('canvas');
        if (canvas) {
            canvas.addEventListener('webglcontextlost', (event) => {
                event.preventDefault();
                this.handleWebGLContextLoss();
            });
            
            canvas.addEventListener('webglcontextrestored', () => {
                this.handleWebGLContextRestored();
            });
        }
    }
    
    // Main error handling method
    handleError(category, error, context = {}) {
        const errorInfo = {
            category,
            message: error.message || String(error),
            stack: error.stack,
            timestamp: Date.now(),
            context,
            id: this.generateErrorId(category, error.message)
        };
        
        // Check if this error should be suppressed
        if (this.shouldSuppressError(errorInfo)) {
            return;
        }
        
        // Log error
        if (this.config.enableConsoleLogging) {
            console.error(`[${category}]`, error, context);
        }
        
        // Store error
        this.storeError(errorInfo);
        
        // Attempt recovery if enabled
        if (this.config.enableRecovery) {
            this.attemptRecovery(category, errorInfo);
        }
        
        // Update system health
        this.updateSystemHealth(category, errorInfo);
        
        return errorInfo;
    }
    
    // Generate consistent error ID
    generateErrorId(category, message) {
        const key = `${category}:${message}`;
        return btoa(key).slice(0, 8);
    }
    
    // Check if error should be suppressed to avoid spam
    shouldSuppressError(errorInfo) {
        if (!this.config.suppressRepeatedErrors) return false;
        
        const count = this.errorCounts.get(errorInfo.id) || 0;
        this.errorCounts.set(errorInfo.id, count + 1);
        
        if (count >= this.config.suppressionThreshold) {
            this.suppressedErrors.add(errorInfo.id);
            return true;
        }
        
        return false;
    }
    
    // Store error for analysis
    storeError(errorInfo) {
        this.errors.push(errorInfo);
        
        // Maintain error history limit
        if (this.errors.length > this.maxErrors) {
            this.errors.shift();
        }
    }
    
    // Attempt to recover from error
    attemptRecovery(category, errorInfo) {
        const recoveryKey = category.toLowerCase().replace(/\s+/g, '_');
        const callback = this.recoveryCallbacks.get(recoveryKey);
        
        if (!callback) return false;
        
        // Check recovery attempt limits
        const attempts = this.recoveryAttempts.get(recoveryKey) || 0;
        if (attempts >= this.maxRecoveryAttempts) {
            console.warn(`Maximum recovery attempts reached for ${category}`);
            return false;
        }
        
        // Throttle recovery attempts
        const lastAttempt = this.lastRecoveryAttempt.get(recoveryKey) || 0;
        const timeSinceLastAttempt = Date.now() - lastAttempt;
        if (timeSinceLastAttempt < 5000) { // 5 second cooldown
            return false;
        }
        
        try {
            console.log(`Attempting recovery for ${category} (attempt ${attempts + 1})`);
            
            this.lastRecoveryAttempt.set(recoveryKey, Date.now());
            this.recoveryAttempts.set(recoveryKey, attempts + 1);
            
            const success = callback(errorInfo);
            
            if (success) {
                console.log(`Recovery successful for ${category}`);
                // Reset attempt counter on success
                this.recoveryAttempts.set(recoveryKey, 0);
                return true;
            } else {
                console.warn(`Recovery failed for ${category}`);
            }
        } catch (recoveryError) {
            console.error(`Recovery callback failed for ${category}:`, recoveryError);
        }
        
        return false;
    }
    
    // Register recovery callback for a category
    registerRecovery(category, callback) {
        const key = category.toLowerCase().replace(/\s+/g, '_');
        this.recoveryCallbacks.set(key, callback);
        console.log(`Recovery callback registered for ${category}`);
    }
    
    // Handle WebGL context loss
    handleWebGLContextLoss() {
        console.warn('WebGL context lost - implementing graceful degradation');
        
        this.systemHealth.webgl = 'critical';
        
        // Notify systems about context loss
        window.dispatchEvent(new CustomEvent('webgl-context-lost'));
        
        // Show user notification
        this.showUserNotification(
            'Graphics Context Lost',
            'The graphics context has been lost. The page will attempt to recover automatically.',
            'warning'
        );
    }
    
    // Handle WebGL context restoration
    handleWebGLContextRestored() {
        console.log('WebGL context restored');
        
        this.systemHealth.webgl = 'good';
        
        // Notify systems about context restoration
        window.dispatchEvent(new CustomEvent('webgl-context-restored'));
        
        this.showUserNotification(
            'Graphics Recovered',
            'The graphics context has been restored successfully.',
            'success'
        );
    }
    
    // Monitor system health
    startHealthMonitoring() {
        setInterval(() => {
            this.checkSystemHealth();
        }, this.config.reportingInterval);
    }
    
    // Check overall system health
    checkSystemHealth() {
        // Check WebGL health
        this.checkWebGLHealth();
        
        // Check performance health
        this.checkPerformanceHealth();
        
        // Check memory health
        this.checkMemoryHealth();
        
        // Calculate overall health
        this.calculateOverallHealth();
        
        // Take action based on health
        this.handleHealthStatus();
    }
    
    // Update system health based on error category
    updateSystemHealth(category, errorInfo) {
        try {
            switch (category) {
                case 'WebGL':
                case 'WebGL Context':
                    this.systemHealth.webgl = errorInfo.severity === 'critical' ? 'critical' : 'warning';
                    break;
                    
                case 'Performance':
                case 'Performance System Update':
                case 'Matrix Rain Update':
                case 'StreamManager Update':
                    this.systemHealth.performance = errorInfo.severity === 'critical' ? 'critical' : 'warning';
                    break;
                    
                case 'Memory':
                case 'Resource Loading':
                    this.systemHealth.memory = errorInfo.severity === 'critical' ? 'critical' : 'warning';
                    break;
                    
                case 'Update Loop Critical':
                    // Critical update loop errors affect overall system
                    this.systemHealth.overall = 'critical';
                    this.systemHealth.webgl = 'critical';
                    this.systemHealth.performance = 'critical';
                    break;
                    
                default:
                    // Generic errors affect overall health
                    if (errorInfo.severity === 'critical') {
                        this.systemHealth.overall = 'warning';
                    }
                    break;
            }
            
            // Recalculate overall health after update
            this.calculateOverallHealth();
            
        } catch (error) {
            console.error('Error updating system health:', error);
        }
    }
    
    // Check WebGL context health
    checkWebGLHealth() {
        try {
            const canvas = document.querySelector('canvas');
            if (!canvas) {
                this.systemHealth.webgl = 'critical';
                return;
            }
            
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            if (!gl) {
                this.systemHealth.webgl = 'critical';
                return;
            }
            
            // Test basic WebGL functionality
            const error = gl.getError();
            if (error !== gl.NO_ERROR) {
                // Don't immediately mark as critical for common errors
                if (error === gl.INVALID_FRAMEBUFFER_OPERATION) {
                    this.systemHealth.webgl = 'warning'; // Framebuffer errors are warnings, not critical
                } else {
                    this.systemHealth.webgl = 'warning';
                }
                console.warn('WebGL error detected:', this.getWebGLErrorName(error));
            } else {
                this.systemHealth.webgl = 'good';
            }
        } catch (error) {
            this.systemHealth.webgl = 'critical';
            this.handleError('WebGL Health Check', error);
        }
    }
    
    // Check performance health
    checkPerformanceHealth() {
        try {
            // Get performance info from global matrixField if available
            if (window.matrixField && window.matrixField.sceneManager) {
                const perfInfo = window.matrixField.sceneManager.getPerformanceInfo();
                if (perfInfo && perfInfo.fps) {
                    if (perfInfo.fps < this.config.fpsThreshold) {
                        this.systemHealth.performance = 'critical';
                    } else if (perfInfo.fps < 30) {
                        this.systemHealth.performance = 'warning';
                    } else {
                        this.systemHealth.performance = 'good';
                    }
                } else {
                    this.systemHealth.performance = 'unknown';
                }
            } else {
                this.systemHealth.performance = 'unknown';
            }
        } catch (error) {
            this.systemHealth.performance = 'critical';
            this.handleError('Performance Health Check', error);
        }
    }
    
    // Check memory health
    checkMemoryHealth() {
        try {
            if (performance.memory) {
                const usedMemory = performance.memory.usedJSHeapSize;
                const totalMemory = performance.memory.totalJSHeapSize;
                
                if (usedMemory > this.config.memoryThreshold) {
                    this.systemHealth.memory = 'warning';
                    
                    if (usedMemory / totalMemory > 0.9) {
                        this.systemHealth.memory = 'critical';
                    }
                } else {
                    this.systemHealth.memory = 'good';
                }
            } else {
                this.systemHealth.memory = 'unknown';
            }
        } catch (error) {
            this.systemHealth.memory = 'critical';
            this.handleError('Memory Health Check', error);
        }
    }
    
    // Calculate overall system health
    calculateOverallHealth() {
        const healthValues = Object.values(this.systemHealth).filter(h => h !== 'unknown');
        
        if (healthValues.includes('critical')) {
            this.systemHealth.overall = 'critical';
        } else if (healthValues.includes('warning')) {
            this.systemHealth.overall = 'warning';
        } else if (healthValues.every(h => h === 'good')) {
            this.systemHealth.overall = 'good';
        } else {
            this.systemHealth.overall = 'unknown';
        }
    }
    
    // Get readable WebGL error name
    getWebGLErrorName(error) {
        const errorNames = {
            0x0500: 'GL_INVALID_ENUM',
            0x0501: 'GL_INVALID_VALUE', 
            0x0502: 'GL_INVALID_OPERATION',
            0x0503: 'GL_STACK_OVERFLOW',
            0x0504: 'GL_STACK_UNDERFLOW',
            0x0505: 'GL_OUT_OF_MEMORY',
            0x0506: 'GL_INVALID_FRAMEBUFFER_OPERATION'
        };
        return errorNames[error] || `GL_ERROR_${error.toString(16)}`;
    }
    
    // Handle system health status
    handleHealthStatus() {
        if (this.systemHealth.overall === 'critical') {
            console.warn('System health is critical, attempting emergency fallback');
            this.triggerEmergencyFallback();
        } else if (this.systemHealth.overall === 'warning') {
            console.warn('System health degraded, monitoring closely');
            this.triggerPerformanceFallback();
        }
    }
    
    // Emergency fallback for critical issues
    triggerEmergencyFallback() {
        try {
            // Notify all systems to enter safe mode
            window.dispatchEvent(new CustomEvent('emergency-fallback', {
                detail: { health: this.systemHealth }
            }));
            
            // Show user notification
            this.showUserNotification(
                'System Emergency',
                'Critical system issues detected. Switching to safe mode for stability.',
                'error'
            );
            
        } catch (error) {
            console.error('Emergency fallback failed:', error);
        }
    }
    
    // Performance fallback for performance issues
    triggerPerformanceFallback() {
        try {
            // Auto-optimize performance if quality manager is available
            if (window.matrixField && window.matrixField.qualityManager) {
                const currentLevel = window.matrixField.qualityManager.currentQuality;
                const lowerLevel = this.getLowerQualityLevel(currentLevel);
                
                if (lowerLevel !== currentLevel) {
                    console.log(`Auto-reducing quality from ${currentLevel} to ${lowerLevel}`);
                    window.matrixField.qualityManager.setQualityLevel(lowerLevel);
                }
            }
        } catch (error) {
            console.error('Performance fallback failed:', error);
        }
    }
    
    // Helper to get lower quality level
    getLowerQualityLevel(current) {
        const levels = ['minimal', 'low', 'medium', 'high', 'ultra'];
        const currentIndex = levels.indexOf(current);
        return currentIndex > 0 ? levels[currentIndex - 1] : current;
    }
    
    // Show user notification
    showUserNotification(title, message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `matrix-notification matrix-notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            border: 1px solid #00aa00;
            border-radius: 4px;
            padding: 16px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 12px;
            max-width: 300px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add type-specific styling
        const colors = {
            info: '#00aa00',
            warning: '#ffaa00', 
            error: '#ff4444',
            success: '#00ff44'
        };
        
        if (colors[type]) {
            notification.style.borderColor = colors[type];
            notification.style.color = colors[type];
        }
        
        notification.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 8px;">${title}</div>
            <div style="font-size: 11px; line-height: 1.4;">${message}</div>
            <div style="text-align: right; margin-top: 8px;">
                <button style="background: none; border: 1px solid; border-radius: 2px; color: inherit; font-family: inherit; font-size: 10px; cursor: pointer; padding: 2px 8px;" onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }
    
    // Get error statistics
    getErrorStats() {
        const now = Date.now();
        const recent = this.errors.filter(e => now - e.timestamp < 300000); // Last 5 minutes
        
        const categories = {};
        this.errors.forEach(error => {
            categories[error.category] = (categories[error.category] || 0) + 1;
        });
        
        return {
            total: this.errors.length,
            recent: recent.length,
            categories,
            suppressed: this.suppressedErrors.size,
            health: this.systemHealth
        };
    }
    
    // Get system health report
    getHealthReport() {
        return {
            systemHealth: { ...this.systemHealth },
            errorCount: this.errors.length,
            recentErrors: this.errors.slice(-10),
            suppressedErrorCount: this.suppressedErrors.size,
            recoveryAttempts: Object.fromEntries(this.recoveryAttempts),
            timestamp: Date.now()
        };
    }
    
    // Clear error history
    clearErrors() {
        this.errors.length = 0;
        this.errorCounts.clear();
        this.suppressedErrors.clear();
        this.recoveryAttempts.clear();
        console.log('Error history cleared');
    }
    
    // Enable/disable error handling features
    configure(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('ErrorHandler configuration updated:', this.config);
    }
    
    // Dispose error handler
    dispose() {
        // Remove global event listeners
        window.removeEventListener('error', this.handleError);
        window.removeEventListener('unhandledrejection', this.handleError);
        
        // Clear data
        this.errors.length = 0;
        this.errorCounts.clear();
        this.suppressedErrors.clear();
        this.recoveryCallbacks.clear();
        
        console.log('ErrorHandler disposed');
    }
}