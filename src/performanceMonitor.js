import * as THREE from 'three';

/**
 * PerformanceMonitor - Advanced performance monitoring and limits enforcement
 * Implements Task 6.4: Performance Monitoring and Limits
 * - FPS monitoring with rolling average calculation
 * - Memory usage tracking for streams and characters 
 * - Performance limiter enforcing 40 streams and 400 characters max
 * - Dynamic quality adjustment when performance targets aren't met
 * - Performance metrics display and warning system
 */
export class PerformanceMonitor {
    constructor(options = {}) {
        // Performance targets and limits
        this.config = {
            // Performance targets (very forgiving)
            targetFPS: 60,
            minAcceptableFPS: 25, // Further reduced from 35 to be very forgiving
            criticalFPS: 15, // Further reduced from 20 to prevent premature emergency mode
            
            // Hard limits as specified in Task 6.4
            maxStreams: 40,
            maxCharacters: 400,
            
            // Monitoring settings (longer windows for stability)
            fpsRollingAverageWindow: 120, // 2 seconds at 60fps for more stable average
            performanceCheckInterval: 2000, // Increased to 2s for less aggressive checking
            memoryCheckInterval: 3000, // Increased to 3s for less aggressive checking
            
            // Dynamic adjustment thresholds (more forgiving)
            qualityAdjustmentThreshold: 10, // Increased from 5 to be less reactive
            memoryWarningThreshold: 300 * 1024 * 1024, // Increased from 200MB to 300MB
            memoryCriticalThreshold: 500 * 1024 * 1024, // Increased from 400MB to 500MB
            
            // Warning system (longer cooldown)
            enableWarnings: true,
            warningCooldown: 10000, // Increased from 5s to 10s to reduce spam
            
            ...options
        };
        
        // FPS monitoring with rolling average
        this.fpsHistory = [];
        this.frameTimeHistory = [];
        this.lastFrameTime = performance.now();
        this.frameCount = 0;
        
        // Performance statistics
        this.stats = {
            fps: {
                current: 60,
                average: 60,
                min: 60,
                max: 60,
                rolling: []
            },
            frameTime: {
                current: 16.67,
                average: 16.67,
                min: 16.67,
                max: 16.67,
                rolling: []
            },
            memory: {
                used: 0,
                textures: 0,
                geometries: 0,
                programs: 0,
                total: 0,
                lastCheck: 0
            },
            performance: {
                level: 'optimal', // optimal, good, fair, poor, critical
                adjustmentCount: 0,
                lastAdjustment: 0,
                framesBelow: 0,
                streamsLimited: 0,
                charactersLimited: 0
            },
            warnings: {
                totalIssued: 0,
                lastWarning: 0,
                recentWarnings: new Map()
            }
        };
        
        // Performance limits state
        this.limits = {
            streamsEnforced: false,
            charactersEnforced: false,
            qualityReduced: false,
            emergencyMode: false
        };
        
        // Emergency mode prevention (very conservative)
        this.emergencyPrevention = {
            criticalFrameCount: 0,
            criticalFrameThreshold: 100, // Require 100 consecutive critical frames (much more conservative)
            lastEmergencyTime: 0,
            emergencyCooldown: 60000, // 60 second cooldown between emergency activations
            startupGracePeriod: 15000, // 15 second grace period after startup
            startTime: Date.now()
        };
        
        // Systems references (set via setters)
        this.renderer = null;
        this.streamManager = null;
        this.qualityManager = null;
        this.lodManager = null;
        this.sceneManager = null;
        
        // Timers for periodic checks
        this.performanceTimer = null;
        this.memoryTimer = null;
        
        // Debug display
        this.debugDisplay = {
            enabled: false,
            element: null,
            updateInterval: 500 // ms
        };
        
        this.isRunning = false;
        console.log('PerformanceMonitor initialized with targets:', {
            targetFPS: this.config.targetFPS,
            maxStreams: this.config.maxStreams,
            maxCharacters: this.config.maxCharacters
        });
    }
    
    /**
     * Start performance monitoring
     */
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.lastFrameTime = performance.now();
        
        // Start periodic performance checks
        this.performanceTimer = setInterval(() => {
            this.checkPerformance();
        }, this.config.performanceCheckInterval);
        
        // Start periodic memory checks
        this.memoryTimer = setInterval(() => {
            this.checkMemoryUsage();
        }, this.config.memoryCheckInterval);
        
        console.log('PerformanceMonitor started');
    }
    
    /**
     * Stop performance monitoring
     */
    stop() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        
        if (this.performanceTimer) {
            clearInterval(this.performanceTimer);
            this.performanceTimer = null;
        }
        
        if (this.memoryTimer) {
            clearInterval(this.memoryTimer);
            this.memoryTimer = null;
        }
        
        console.log('PerformanceMonitor stopped');
    }
    
    /**
     * Update FPS and frame time statistics (call every frame)
     */
    updateFPS() {
        if (!this.isRunning) return;
        
        const now = performance.now();
        const frameTime = now - this.lastFrameTime;
        this.lastFrameTime = now;
        this.frameCount++;
        
        // Calculate current FPS
        const currentFPS = Math.min(1000 / frameTime, 240); // Cap at 240fps
        
        // Update rolling averages
        this.fpsHistory.push(currentFPS);
        this.frameTimeHistory.push(frameTime);
        
        // Maintain rolling window
        if (this.fpsHistory.length > this.config.fpsRollingAverageWindow) {
            this.fpsHistory.shift();
            this.frameTimeHistory.shift();
        }
        
        // Calculate statistics
        this.updateFPSStats();
        
        // Check for performance issues
        this.checkFramePerformance(currentFPS);
    }
    
    /**
     * Update FPS statistics from rolling window
     */
    updateFPSStats() {
        if (this.fpsHistory.length === 0) return;
        
        // Current values
        this.stats.fps.current = this.fpsHistory[this.fpsHistory.length - 1];
        this.stats.frameTime.current = this.frameTimeHistory[this.frameTimeHistory.length - 1];
        
        // Rolling average
        const fpsSum = this.fpsHistory.reduce((sum, fps) => sum + fps, 0);
        const frameTimeSum = this.frameTimeHistory.reduce((sum, time) => sum + time, 0);
        
        this.stats.fps.average = fpsSum / this.fpsHistory.length;
        this.stats.frameTime.average = frameTimeSum / this.frameTimeHistory.length;
        
        // Min/Max
        this.stats.fps.min = Math.min(...this.fpsHistory);
        this.stats.fps.max = Math.max(...this.fpsHistory);
        this.stats.frameTime.min = Math.min(...this.frameTimeHistory);
        this.stats.frameTime.max = Math.max(...this.frameTimeHistory);
        
        // Store rolling data for external access
        this.stats.fps.rolling = [...this.fpsHistory];
        this.stats.frameTime.rolling = [...this.frameTimeHistory];
    }
    
    /**
     * Check frame-by-frame performance
     */
    checkFramePerformance(currentFPS) {
        // Track frames below target
        if (currentFPS < this.config.targetFPS) {
            this.stats.performance.framesBelow++;
        } else {
            this.stats.performance.framesBelow = 0; // Reset counter
        }
        
        // Trigger adjustment if consistently below target
        if (this.stats.performance.framesBelow >= this.config.qualityAdjustmentThreshold) {
            this.triggerPerformanceAdjustment('fps_below_target');
            this.stats.performance.framesBelow = 0;
        }
    }
    
    /**
     * Periodic performance check
     */
    checkPerformance() {
        if (!this.isRunning) return;
        
        const avgFPS = this.stats.fps.average;
        let newLevel = 'optimal';
        
        // Determine performance level
        if (avgFPS >= this.config.targetFPS * 0.95) {
            newLevel = 'optimal';
        } else if (avgFPS >= this.config.minAcceptableFPS) {
            newLevel = 'good';
        } else if (avgFPS >= this.config.criticalFPS) {
            newLevel = 'fair';
        } else if (avgFPS >= this.config.criticalFPS * 0.8) {
            newLevel = 'poor';
        } else {
            newLevel = 'critical';
        }
        
        const oldLevel = this.stats.performance.level;
        this.stats.performance.level = newLevel;
        
        // Check stream and character limits
        this.enforceStreamLimits();
        this.enforceCharacterLimits();
        
        // Trigger adjustments if performance degraded
        if (this.getPerformanceScore(newLevel) < this.getPerformanceScore(oldLevel)) {
            this.triggerPerformanceAdjustment('performance_degradation');
        }
        
        // Issue warnings for poor performance
        if (newLevel === 'poor' || newLevel === 'critical') {
            this.issueWarning('performance', `Performance level: ${newLevel} (${avgFPS.toFixed(1)} fps average)`);
        }
    }
    
    /**
     * Check memory usage
     */
    checkMemoryUsage() {
        if (!this.renderer || !this.isRunning) return;
        
        const info = this.renderer.info;
        const memory = info.memory;
        
        this.stats.memory = {
            used: this.getMemoryUsage(),
            textures: memory.textures,
            geometries: memory.geometries,
            programs: info.programs?.length || 0,
            total: memory.textures + memory.geometries,
            lastCheck: Date.now()
        };
        
        // Check memory thresholds
        if (this.stats.memory.used > this.config.memoryCriticalThreshold) {
            this.issueWarning('memory_critical', `Critical memory usage: ${(this.stats.memory.used / 1024 / 1024).toFixed(1)}MB`);
            this.triggerPerformanceAdjustment('memory_critical');
        } else if (this.stats.memory.used > this.config.memoryWarningThreshold) {
            this.issueWarning('memory_warning', `High memory usage: ${(this.stats.memory.used / 1024 / 1024).toFixed(1)}MB`);
        }
    }
    
    /**
     * Enforce stream count limits (40 max as per Task 6.4)
     */
    enforceStreamLimits() {
        if (!this.streamManager) return;
        
        const stats = this.streamManager.getStats();
        const activeStreams = stats.streamCount;
        
        if (activeStreams > this.config.maxStreams) {
            this.limits.streamsEnforced = true;
            this.stats.performance.streamsLimited++;
            
            // Request stream manager to reduce streams
            if (this.streamManager.reduceStreams) {
                const reduction = activeStreams - this.config.maxStreams;
                this.streamManager.reduceStreams(reduction);
                this.issueWarning('streams_limited', `Reduced streams by ${reduction} (${activeStreams} -> ${this.config.maxStreams})`);
            }
        } else {
            this.limits.streamsEnforced = false;
        }
    }
    
    /**
     * Enforce character count limits (400 max as per Task 6.4)
     */
    enforceCharacterLimits() {
        if (!this.streamManager) return;
        
        const stats = this.streamManager.getStats();
        const totalCharacters = stats.totalCharacters;
        
        if (totalCharacters > this.config.maxCharacters) {
            this.limits.charactersEnforced = true;
            this.stats.performance.charactersLimited++;
            
            // Request character reduction through stream management
            if (this.streamManager.limitCharacters) {
                this.streamManager.limitCharacters(this.config.maxCharacters);
                this.issueWarning('characters_limited', `Limited characters to ${this.config.maxCharacters} (was ${totalCharacters})`);
            }
        } else {
            this.limits.charactersEnforced = false;
        }
    }
    
    /**
     * Trigger performance adjustment
     */
    triggerPerformanceAdjustment(reason) {
        const now = Date.now();
        
        // Prevent too frequent adjustments
        if (now - this.stats.performance.lastAdjustment < 2000) return;
        
        this.stats.performance.adjustmentCount++;
        this.stats.performance.lastAdjustment = now;
        
        console.log(`Performance adjustment triggered: ${reason}`);
        
        // Apply adjustments in order of effectiveness
        this.applyQualityReduction();
        this.applyLODReduction();
        this.applyStreamReduction();
        
        // Last resort: emergency mode (with prevention logic)
        if (this.stats.performance.level === 'critical') {
            this.emergencyPrevention.criticalFrameCount++;
            
            // Check if we're still in startup grace period
            const timeSinceStart = Date.now() - this.emergencyPrevention.startTime;
            const isInGracePeriod = timeSinceStart < this.emergencyPrevention.startupGracePeriod;
            
            // Only enter emergency mode if we've had sustained critical performance,
            // enough time has passed since startup and last emergency activation
            const timeSinceLastEmergency = Date.now() - this.emergencyPrevention.lastEmergencyTime;
            const shouldEnterEmergency = 
                !isInGracePeriod &&
                this.emergencyPrevention.criticalFrameCount >= this.emergencyPrevention.criticalFrameThreshold &&
                timeSinceLastEmergency > this.emergencyPrevention.emergencyCooldown;
                
            if (shouldEnterEmergency) {
                this.enterEmergencyMode();
                this.emergencyPrevention.lastEmergencyTime = Date.now();
                this.emergencyPrevention.criticalFrameCount = 0;
            } else if (isInGracePeriod) {
                // Don't count critical frames during startup grace period
                this.emergencyPrevention.criticalFrameCount = 0;
            }
        } else {
            // Reset critical frame count if performance improves
            this.emergencyPrevention.criticalFrameCount = 0;
            
            // Auto-exit emergency mode if performance is good enough
            if (this.limits.emergencyMode && 
                (this.stats.performance.level === 'optimal' || this.stats.performance.level === 'good')) {
                this.exitEmergencyMode();
            }
        }
    }
    
    /**
     * Apply quality reduction
     */
    applyQualityReduction() {
        if (this.qualityManager && !this.limits.qualityReduced) {
            this.limits.qualityReduced = true;
            
            // Reduce post-processing quality
            if (this.sceneManager) {
                this.sceneManager.setPostProcessingQuality('medium');
                console.log('Performance adjustment: Reduced post-processing quality');
            }
            
            // Set quality manager to lower level
            this.qualityManager.setQualityLevel('medium');
            console.log('Performance adjustment: Reduced overall quality level');
        }
    }
    
    /**
     * Apply LOD system reduction
     */
    applyLODReduction() {
        if (this.lodManager) {
            // Make LOD more aggressive
            this.lodManager.updateConfig({
                levels: this.lodManager.config.levels.map(level => ({
                    ...level,
                    distance: level.distance * 0.8, // Reduce distances by 20%
                    detail: level.detail * 0.9 // Reduce detail by 10%
                }))
            });
            console.log('Performance adjustment: Made LOD system more aggressive');
        }
    }
    
    /**
     * Apply stream reduction
     */
    applyStreamReduction() {
        if (this.streamManager) {
            // Reduce target streams
            const currentTarget = this.streamManager.config.targetStreams;
            const newTarget = Math.max(5, Math.floor(currentTarget * 0.8));
            
            this.streamManager.config.targetStreams = newTarget;
            console.log(`Performance adjustment: Reduced target streams from ${currentTarget} to ${newTarget}`);
        }
    }
    
    /**
     * Enter emergency mode
     */
    enterEmergencyMode() {
        if (this.limits.emergencyMode) return;
        
        this.limits.emergencyMode = true;
        console.warn('Entering emergency performance mode');
        
        // Disable expensive features
        if (this.sceneManager) {
            this.sceneManager.setPostProcessingEnabled(false);
            this.sceneManager.setBloomEnabled(false);
            this.sceneManager.setDepthOfFieldEnabled(false);
        }
        
        // Minimize streams and characters
        if (this.streamManager) {
            this.streamManager.config.targetStreams = 3;
            this.streamManager.config.maxStreams = 5;
        }
        
        // Disable LOD transitions
        if (this.lodManager) {
            this.lodManager.setEnabled(false);
        }
        
        this.issueWarning('emergency_mode', 'Entered emergency performance mode - features disabled');
    }

    /**
     * Exit emergency mode when performance improves
     */
    exitEmergencyMode() {
        if (!this.limits.emergencyMode) return;
        
        this.limits.emergencyMode = false;
        console.log('Exiting emergency performance mode - performance improved');
        
        // Re-enable features gradually
        if (this.sceneManager) {
            this.sceneManager.setPostProcessingEnabled(true);
            this.sceneManager.setPostProcessingQuality('medium'); // Start with medium quality
        }
        
        // Restore stream settings gradually
        if (this.streamManager) {
            this.streamManager.config.targetStreams = 15; // Conservative restoration
            this.streamManager.config.maxStreams = 25;
        }
        
        // Re-enable LOD
        if (this.lodManager) {
            this.lodManager.setEnabled(true);
        }
        
        // Reset other limits to allow gradual improvement
        this.limits.qualityReduced = false;
        this.limits.streamsEnforced = false;
        this.limits.charactersEnforced = false;
        
        this.issueWarning('emergency_exit', 'Exited emergency mode - features re-enabled');
    }
    
    /**
     * Get estimated memory usage
     */
    getMemoryUsage() {
        if (!this.renderer) return 0;
        
        const info = this.renderer.info.memory;
        
        // Rough estimation based on WebGL resources
        const textureMemory = info.textures * 1024 * 1024; // ~1MB per texture estimate
        const geometryMemory = info.geometries * 100 * 1024; // ~100KB per geometry estimate
        
        return textureMemory + geometryMemory;
    }
    
    /**
     * Get performance score for comparison
     */
    getPerformanceScore(level) {
        const scores = {
            'optimal': 5,
            'good': 4,
            'fair': 3,
            'poor': 2,
            'critical': 1
        };
        return scores[level] || 0;
    }
    
    /**
     * Issue performance warning
     */
    issueWarning(type, message) {
        if (!this.config.enableWarnings) return;
        
        const now = Date.now();
        
        // Check cooldown for this warning type
        const lastWarning = this.stats.warnings.recentWarnings.get(type) || 0;
        if (now - lastWarning < this.config.warningCooldown) return;
        
        this.stats.warnings.recentWarnings.set(type, now);
        this.stats.warnings.totalIssued++;
        this.stats.warnings.lastWarning = now;
        
        console.warn(`Performance Warning [${type}]: ${message}`);
        
        // Emit custom event for external handling
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('performance-warning', {
                detail: { type, message, timestamp: now }
            }));
        }
    }
    
    /**
     * Set system references
     */
    setRenderer(renderer) {
        this.renderer = renderer;
    }
    
    setStreamManager(streamManager) {
        this.streamManager = streamManager;
    }
    
    setQualityManager(qualityManager) {
        this.qualityManager = qualityManager;
    }
    
    setLODManager(lodManager) {
        this.lodManager = lodManager;
    }
    
    setSceneManager(sceneManager) {
        this.sceneManager = sceneManager;
    }
    
    /**
     * Get comprehensive performance statistics
     */
    getStats() {
        return {
            ...this.stats,
            config: { ...this.config },
            limits: { ...this.limits },
            isRunning: this.isRunning,
            frameCount: this.frameCount
        };
    }
    
    /**
     * Get performance summary for debugging
     */
    getPerformanceSummary() {
        const stats = this.stats;
        return {
            fps: `${stats.fps.current.toFixed(1)} (avg: ${stats.fps.average.toFixed(1)}, range: ${stats.fps.min.toFixed(1)}-${stats.fps.max.toFixed(1)})`,
            frameTime: `${stats.frameTime.current.toFixed(2)}ms (avg: ${stats.frameTime.average.toFixed(2)}ms)`,
            performance: stats.performance.level,
            memory: `${(stats.memory.used / 1024 / 1024).toFixed(1)}MB (textures: ${stats.memory.textures}, geometries: ${stats.memory.geometries})`,
            limits: `streams: ${this.limits.streamsEnforced ? 'ENFORCED' : 'ok'}, characters: ${this.limits.charactersEnforced ? 'ENFORCED' : 'ok'}`,
            warnings: stats.warnings.totalIssued,
            adjustments: stats.performance.adjustmentCount
        };
    }
    
    /**
     * Enable/disable debug display
     */
    setDebugDisplay(enabled) {
        this.debugDisplay.enabled = enabled;
        
        if (enabled && !this.debugDisplay.element) {
            this.createDebugDisplay();
        } else if (!enabled && this.debugDisplay.element) {
            this.removeDebugDisplay();
        }
    }
    
    /**
     * Create debug display element
     */
    createDebugDisplay() {
        if (typeof document === 'undefined') return;
        
        this.debugDisplay.element = document.createElement('div');
        this.debugDisplay.element.id = 'performance-monitor-debug';
        this.debugDisplay.element.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.8);
            color: #00ff00;
            font-family: monospace;
            font-size: 12px;
            padding: 10px;
            border-radius: 5px;
            z-index: 10000;
            min-width: 300px;
            max-width: 400px;
        `;
        
        document.body.appendChild(this.debugDisplay.element);
        
        // Start update timer
        this.debugDisplay.timer = setInterval(() => {
            this.updateDebugDisplay();
        }, this.debugDisplay.updateInterval);
    }
    
    /**
     * Update debug display content
     */
    updateDebugDisplay() {
        if (!this.debugDisplay.element) return;
        
        const summary = this.getPerformanceSummary();
        const limits = this.config;
        const streamStats = this.streamManager?.getStats();
        
        this.debugDisplay.element.innerHTML = `
            <div style="color: #00ff00; font-weight: bold; margin-bottom: 8px;">Performance Monitor</div>
            <div>FPS: ${summary.fps}</div>
            <div>Frame Time: ${summary.frameTime}</div>
            <div>Performance: <span style="color: ${this.getPerformanceColor()}">${summary.performance}</span></div>
            <div>Memory: ${summary.memory}</div>
            <div style="margin-top: 8px; color: #ffff00;">Limits (Task 6.4):</div>
            <div>Streams: ${streamStats?.streamCount || 0}/${limits.maxStreams} ${this.limits.streamsEnforced ? '⚠️' : '✓'}</div>
            <div>Characters: ${streamStats?.totalCharacters || 0}/${limits.maxCharacters} ${this.limits.charactersEnforced ? '⚠️' : '✓'}</div>
            <div style="margin-top: 8px;">Warnings: ${summary.warnings}</div>
            <div>Adjustments: ${summary.adjustments}</div>
            <div style="margin-top: 8px; font-size: 10px; color: #888;">
                Target: ${limits.targetFPS}fps | Min: ${limits.minAcceptableFPS}fps | Critical: ${limits.criticalFPS}fps
            </div>
        `;
    }
    
    /**
     * Get performance level color for debug display
     */
    getPerformanceColor() {
        switch (this.stats.performance.level) {
            case 'optimal': return '#00ff00';
            case 'good': return '#80ff00';
            case 'fair': return '#ffff00';
            case 'poor': return '#ff8000';
            case 'critical': return '#ff0000';
            default: return '#ffffff';
        }
    }
    
    /**
     * Remove debug display
     */
    removeDebugDisplay() {
        if (this.debugDisplay.element) {
            this.debugDisplay.element.remove();
            this.debugDisplay.element = null;
        }
        
        if (this.debugDisplay.timer) {
            clearInterval(this.debugDisplay.timer);
            this.debugDisplay.timer = null;
        }
    }
    
    /**
     * Reset performance statistics
     */
    reset() {
        this.fpsHistory = [];
        this.frameTimeHistory = [];
        this.frameCount = 0;
        this.lastFrameTime = performance.now();
        
        this.stats.performance.adjustmentCount = 0;
        this.stats.performance.framesBelow = 0;
        this.stats.performance.streamsLimited = 0;
        this.stats.performance.charactersLimited = 0;
        this.stats.warnings.totalIssued = 0;
        this.stats.warnings.recentWarnings.clear();
        
        this.limits.streamsEnforced = false;
        this.limits.charactersEnforced = false;
        this.limits.qualityReduced = false;
        this.limits.emergencyMode = false;
        
        console.log('PerformanceMonitor statistics reset');
    }
    
    /**
     * Dispose and cleanup
     */
    dispose() {
        this.stop();
        this.removeDebugDisplay();
        
        this.renderer = null;
        this.streamManager = null;
        this.qualityManager = null;
        this.lodManager = null;
        this.sceneManager = null;
        
        console.log('PerformanceMonitor disposed');
    }
}