export class AnimationLoop {
    constructor(options = {}) {
        // Animation state
        this.isRunning = false;
        this.isPaused = false;
        this.animationId = null;
        
        // Timing
        this.startTime = 0;
        this.lastFrameTime = 0;
        this.currentTime = 0;
        this.deltaTime = 0;
        this.frameCount = 0;
        this.totalTime = 0;
        
        // Performance tracking
        this.targetFPS = options.targetFPS || 60;
        this.targetFrameTime = 1000 / this.targetFPS;
        this.actualFPS = 0;
        this.frameTimeHistory = [];
        this.maxHistoryLength = 60; // Track last 60 frames
        
        // Performance monitoring
        this.performanceStats = {
            averageFPS: 0,
            minFPS: Infinity,
            maxFPS: 0,
            frameDrops: 0,
            totalFrames: 0,
            smoothFrameTime: 0,
            performanceRating: 'excellent'
        };
        
        // Callbacks
        this.updateCallbacks = [];
        this.renderCallbacks = [];
        this.performanceCallbacks = [];
        
        // Configuration
        this.config = {
            enablePerformanceMonitoring: true,
            adaptiveQuality: true,
            maxDeltaTime: 100, // Cap delta time to prevent large jumps
            smoothingFactor: 0.9, // For smoothed frame time calculation
            performanceUpdateInterval: 1000, // Update performance stats every second
            ...options
        };
        
        // Internal state
        this.lastPerformanceUpdate = 0;
        this.smoothFrameTime = this.targetFrameTime;
        
        console.log('AnimationLoop created with target FPS:', this.targetFPS);
    }
    
    // Callback registration
    addUpdateCallback(callback, priority = 0) {
        if (typeof callback !== 'function') {
            console.warn('Update callback must be a function');
            return false;
        }
        
        this.updateCallbacks.push({ callback, priority });
        this.updateCallbacks.sort((a, b) => b.priority - a.priority);
        return true;
    }
    
    removeUpdateCallback(callback) {
        const index = this.updateCallbacks.findIndex(cb => cb.callback === callback);
        if (index !== -1) {
            this.updateCallbacks.splice(index, 1);
            return true;
        }
        return false;
    }
    
    addRenderCallback(callback, priority = 0) {
        if (typeof callback !== 'function') {
            console.warn('Render callback must be a function');
            return false;
        }
        
        this.renderCallbacks.push({ callback, priority });
        this.renderCallbacks.sort((a, b) => b.priority - a.priority);
        return true;
    }
    
    removeRenderCallback(callback) {
        const index = this.renderCallbacks.findIndex(cb => cb.callback === callback);
        if (index !== -1) {
            this.renderCallbacks.splice(index, 1);
            return true;
        }
        return false;
    }
    
    addPerformanceCallback(callback) {
        if (typeof callback !== 'function') {
            console.warn('Performance callback must be a function');
            return false;
        }
        
        this.performanceCallbacks.push(callback);
        return true;
    }
    
    // Animation control
    start() {
        if (this.isRunning) {
            console.warn('AnimationLoop already running');
            return false;
        }
        
        this.isRunning = true;
        this.isPaused = false;
        this.startTime = performance.now();
        this.lastFrameTime = this.startTime;
        this.frameCount = 0;
        
        // Reset performance stats
        this.resetPerformanceStats();
        
        console.log('AnimationLoop started');
        this.tick();
        return true;
    }
    
    stop() {
        if (!this.isRunning) {
            console.warn('AnimationLoop not running');
            return false;
        }
        
        this.isRunning = false;
        this.isPaused = false;
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        
        console.log('AnimationLoop stopped');
        console.log('Final stats:', this.getPerformanceStats());
        return true;
    }
    
    pause() {
        if (!this.isRunning || this.isPaused) {
            console.warn('AnimationLoop not running or already paused');
            return false;
        }
        
        this.isPaused = true;
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        
        console.log('AnimationLoop paused');
        return true;
    }
    
    resume() {
        if (!this.isRunning || !this.isPaused) {
            console.warn('AnimationLoop not running or not paused');
            return false;
        }
        
        this.isPaused = false;
        this.lastFrameTime = performance.now(); // Reset timing to prevent large delta
        
        console.log('AnimationLoop resumed');
        this.tick();
        return true;
    }
    
    // Main animation loop
    tick() {
        if (!this.isRunning || this.isPaused) return;
        
        try {
            // Schedule next frame
            this.animationId = requestAnimationFrame(() => this.tick());
            
            // Calculate timing
            this.currentTime = performance.now();
            this.deltaTime = Math.min(this.currentTime - this.lastFrameTime, this.config.maxDeltaTime);
            this.totalTime = this.currentTime - this.startTime;
            this.frameCount++;
            
            // Update performance tracking
            if (this.config.enablePerformanceMonitoring) {
                this.updatePerformanceTracking();
            }
            
            // Execute update callbacks
            this.executeUpdateCallbacks();
            
            // Execute render callbacks
            this.executeRenderCallbacks();
            
            // Update timing for next frame
            this.lastFrameTime = this.currentTime;
            
        } catch (error) {
            console.error('AnimationLoop tick error:', error);
            this.stop(); // Stop on critical errors
        }
    }
    
    executeUpdateCallbacks() {
        for (const callbackInfo of this.updateCallbacks) {
            try {
                callbackInfo.callback(this.deltaTime, this.getTimingInfo());
            } catch (error) {
                console.error('Update callback error:', error);
            }
        }
    }
    
    executeRenderCallbacks() {
        for (const callbackInfo of this.renderCallbacks) {
            try {
                callbackInfo.callback(this.deltaTime, this.getTimingInfo());
            } catch (error) {
                console.error('Render callback error:', error);
            }
        }
    }
    
    // Performance monitoring
    updatePerformanceTracking() {
        // Calculate current FPS
        if (this.deltaTime > 0) {
            this.actualFPS = 1000 / this.deltaTime;
        }
        
        // Update frame time history
        this.frameTimeHistory.push(this.deltaTime);
        if (this.frameTimeHistory.length > this.maxHistoryLength) {
            this.frameTimeHistory.shift();
        }
        
        // Update smoothed frame time
        this.smoothFrameTime = (this.smoothFrameTime * this.config.smoothingFactor) + 
                               (this.deltaTime * (1 - this.config.smoothingFactor));
        
        // Update performance stats periodically
        if (this.currentTime - this.lastPerformanceUpdate >= this.config.performanceUpdateInterval) {
            this.updatePerformanceStats();
            this.lastPerformanceUpdate = this.currentTime;
        }
    }
    
    updatePerformanceStats() {
        if (this.frameTimeHistory.length === 0) return;
        
        // Calculate average FPS from frame history
        const avgFrameTime = this.frameTimeHistory.reduce((sum, time) => sum + time, 0) / this.frameTimeHistory.length;
        this.performanceStats.averageFPS = 1000 / avgFrameTime;
        
        // Calculate min/max FPS
        const fpsList = this.frameTimeHistory.map(time => 1000 / time);
        this.performanceStats.minFPS = Math.min(...fpsList);
        this.performanceStats.maxFPS = Math.max(...fpsList);
        
        // Count frame drops (frames significantly longer than target)
        const frameDropThreshold = this.targetFrameTime * 1.5;
        this.performanceStats.frameDrops = this.frameTimeHistory.filter(time => time > frameDropThreshold).length;
        
        // Update total frames
        this.performanceStats.totalFrames = this.frameCount;
        
        // Update smoothed frame time
        this.performanceStats.smoothFrameTime = this.smoothFrameTime;
        
        // Calculate performance rating
        this.performanceStats.performanceRating = this.calculatePerformanceRating();
        
        // Notify performance callbacks
        for (const callback of this.performanceCallbacks) {
            try {
                callback(this.getPerformanceStats());
            } catch (error) {
                console.error('Performance callback error:', error);
            }
        }
    }
    
    calculatePerformanceRating() {
        const avgFPS = this.performanceStats.averageFPS;
        const targetFPS = this.targetFPS;
        const frameDropRatio = this.performanceStats.frameDrops / this.frameTimeHistory.length;
        
        if (avgFPS >= targetFPS * 0.95 && frameDropRatio < 0.05) {
            return 'excellent';
        } else if (avgFPS >= targetFPS * 0.85 && frameDropRatio < 0.1) {
            return 'good';
        } else if (avgFPS >= targetFPS * 0.7 && frameDropRatio < 0.2) {
            return 'fair';
        } else if (avgFPS >= targetFPS * 0.5) {
            return 'poor';
        } else {
            return 'critical';
        }
    }
    
    resetPerformanceStats() {
        this.performanceStats = {
            averageFPS: 0,
            minFPS: Infinity,
            maxFPS: 0,
            frameDrops: 0,
            totalFrames: 0,
            smoothFrameTime: this.targetFrameTime,
            performanceRating: 'excellent'
        };
        
        this.frameTimeHistory.length = 0;
        this.lastPerformanceUpdate = 0;
    }
    
    // Information getters
    getTimingInfo() {
        return {
            deltaTime: this.deltaTime,
            currentTime: this.currentTime,
            totalTime: this.totalTime,
            frameCount: this.frameCount,
            actualFPS: this.actualFPS,
            targetFPS: this.targetFPS,
            isRunning: this.isRunning,
            isPaused: this.isPaused
        };
    }
    
    getPerformanceStats() {
        return {
            ...this.performanceStats,
            currentFPS: this.actualFPS,
            targetFPS: this.targetFPS,
            frameTime: this.deltaTime,
            smoothFrameTime: this.smoothFrameTime,
            uptime: this.totalTime,
            frameCount: this.frameCount
        };
    }
    
    getDetailedStats() {
        return {
            timing: this.getTimingInfo(),
            performance: this.getPerformanceStats(),
            callbacks: {
                updateCallbacks: this.updateCallbacks.length,
                renderCallbacks: this.renderCallbacks.length,
                performanceCallbacks: this.performanceCallbacks.length
            },
            config: { ...this.config }
        };
    }
    
    // Configuration management
    setTargetFPS(fps) {
        if (fps <= 0 || fps > 240) {
            console.warn('Invalid target FPS:', fps);
            return false;
        }
        
        this.targetFPS = fps;
        this.targetFrameTime = 1000 / fps;
        console.log('Target FPS updated to:', fps);
        return true;
    }
    
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('AnimationLoop configuration updated');
    }
    
    // Utility methods
    getTargetFrameTime() {
        return this.targetFrameTime;
    }
    
    getCurrentFPS() {
        return this.actualFPS;
    }
    
    getAverageFPS() {
        return this.performanceStats.averageFPS;
    }
    
    isPerformanceGood() {
        const rating = this.performanceStats.performanceRating;
        return rating === 'excellent' || rating === 'good';
    }
    
    isRunning() {
        return this.isRunning;
    }
    
    isPaused() {
        return this.isPaused;
    }
    
    // Debugging and development
    logStatus() {
        console.log('=== AnimationLoop Status ===');
        console.log('State:', { 
            running: this.isRunning, 
            paused: this.isPaused,
            frameCount: this.frameCount,
            uptime: (this.totalTime / 1000).toFixed(2) + 's'
        });
        console.log('Performance:', this.getPerformanceStats());
        console.log('Callbacks:', {
            update: this.updateCallbacks.length,
            render: this.renderCallbacks.length,
            performance: this.performanceCallbacks.length
        });
    }
    
    // Cleanup
    dispose() {
        this.stop();
        
        // Clear all callbacks
        this.updateCallbacks.length = 0;
        this.renderCallbacks.length = 0;
        this.performanceCallbacks.length = 0;
        
        // Clear performance history
        this.frameTimeHistory.length = 0;
        
        console.log('AnimationLoop disposed');
    }
}