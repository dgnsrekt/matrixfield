import * as THREE from 'three';

/**
 * GTX 1060 Performance Optimizer - Task 6.5
 * Specialized optimizer targeting GTX 1060 hardware for consistent 60fps performance
 * Memory target: Under 200MB
 * Performance target: Consistent 60fps (adaptive quality kicks in at 58fps)
 */
export class GTX1060Optimizer {
    constructor(systems) {
        this.systems = systems; // { performanceMonitor, streamManager, lodManager, frustumCuller, etc. }
        
        // GTX 1060 hardware profile
        this.hardwareProfile = {
            name: 'GTX 1060',
            memoryTarget: 200 * 1024 * 1024, // 200MB
            memoryWarning: 180 * 1024 * 1024, // Warning at 180MB
            targetFPS: 60,
            adaptiveThreshold: 58, // Start quality reduction at 58fps
            criticalThreshold: 50, // Emergency reductions at 50fps
            
            // GTX 1060 optimal rendering limits
            maxVertices: 100000,      // Vertex processing limit
            maxDrawCalls: 500,        // Draw call limit per frame
            maxTextures: 16,          // Texture unit limit
            
            // Optimal settings discovered through profiling
            optimalStreamCount: 25,   // Sweet spot for GTX 1060
            optimalCharacters: 275,   // Character limit for smooth performance
            maxLODDistance: 120,      // Maximum LOD calculation distance
            aggressiveCullingDist: 150 // Aggressive culling beyond this distance
        };
        
        // Current optimization state
        this.state = {
            isOptimized: false,
            currentProfile: 'unoptimized',
            memoryPressure: 'normal', // normal, warning, critical
            performanceLevel: 'optimal', // optimal, good, fair, poor, critical
            adaptationsApplied: [],
            lastOptimization: 0,
            framesSinceLastCheck: 0
        };
        
        // Optimization strategies in order of preference
        this.strategies = [
            { name: 'lod_distance_reduction', priority: 1, memoryImpact: 0.15, performanceGain: 0.10 },
            { name: 'culling_aggression', priority: 2, memoryImpact: 0.05, performanceGain: 0.15 },
            { name: 'stream_count_reduction', priority: 3, memoryImpact: 0.25, performanceGain: 0.20 },
            { name: 'character_limit_reduction', priority: 4, memoryImpact: 0.20, performanceGain: 0.18 },
            { name: 'post_processing_reduction', priority: 5, memoryImpact: 0.10, performanceGain: 0.25 },
            { name: 'texture_quality_reduction', priority: 6, memoryImpact: 0.30, performanceGain: 0.12 },
            { name: 'geometry_simplification', priority: 7, memoryImpact: 0.35, performanceGain: 0.15 }
        ];
        
        // Performance monitoring
        this.performanceHistory = {
            fps: [],
            memory: [],
            frameTime: [],
            windowSize: 120 // 2 seconds at 60fps
        };
        
        console.log('GTX 1060 Optimizer initialized with targets:', this.hardwareProfile);
    }
    
    /**
     * Apply GTX 1060 optimized configuration
     */
    applyGTX1060Configuration() {
        console.log('Applying GTX 1060 optimized configuration...');
        
        try {
            // Configure StreamManager for optimal performance
            this.optimizeStreamManager();
            
            // Configure LOD system for GTX 1060
            this.optimizeLODSystem();
            
            // Configure frustum culling for performance
            this.optimizeFrustumCulling();
            
            // Configure performance monitor with GTX 1060 targets
            this.configurePerformanceMonitor();
            
            // Apply post-processing optimizations
            this.optimizePostProcessing();
            
            this.state.isOptimized = true;
            this.state.currentProfile = 'gtx1060_optimized';
            this.state.lastOptimization = Date.now();
            
            console.log('✓ GTX 1060 configuration applied successfully');
            return true;
            
        } catch (error) {
            console.error('Failed to apply GTX 1060 configuration:', error);
            return false;
        }
    }
    
    /**
     * Optimize StreamManager for GTX 1060
     */
    optimizeStreamManager() {
        if (!this.systems.streamManager) return;
        
        const sm = this.systems.streamManager;
        
        // GTX 1060 optimal stream configuration
        sm.config.maxStreams = this.hardwareProfile.optimalStreamCount;
        sm.config.targetStreams = Math.floor(this.hardwareProfile.optimalStreamCount * 0.8); // 20 streams
        
        // Optimize character counts
        sm.config.charactersPerStream.min = 8;
        sm.config.charactersPerStream.max = 11; // Reduced from 12
        
        // Optimize spawn and movement for performance
        sm.config.spawnArea.xMin = -20; // Reduced spawn area
        sm.config.spawnArea.xMax = 20;
        sm.config.spawnArea.yMin = -15;
        sm.config.spawnArea.yMax = 15;
        
        // Optimize movement physics for performance
        sm.config.acceleration.maxVelocity = 12; // Reduced from 15
        sm.config.acceleration.scaleFactor = 18; // Reduced from 20
        
        // Set target character limit
        if (sm.limitCharacters) {
            sm.limitCharacters(this.hardwareProfile.optimalCharacters);
        }
        
        console.log('✓ StreamManager optimized for GTX 1060');
    }
    
    /**
     * Optimize LOD system for GTX 1060
     */
    optimizeLODSystem() {
        if (!this.systems.lodManager) return;
        
        const lod = this.systems.lodManager;
        
        // GTX 1060 optimized LOD levels with closer transitions
        const gtx1060LODLevels = [
            {
                name: 'high',
                distance: 25,        // Reduced from 30
                size: 1.0,
                curveSegments: 3,    // Reduced from 4
                bevelEnabled: false, // Disabled for performance
                detail: 0.9
            },
            {
                name: 'medium',
                distance: 45,        // Reduced from 50
                size: 0.85,          // Slightly smaller
                curveSegments: 2,
                bevelEnabled: false,
                detail: 0.6
            },
            {
                name: 'low',
                distance: 70,        // Reduced from 75
                size: 0.7,           // Smaller
                curveSegments: 1,
                bevelEnabled: false,
                detail: 0.4
            },
            {
                name: 'minimal',
                distance: this.hardwareProfile.maxLODDistance, // 120
                size: 0.5,           // Much smaller
                curveSegments: 1,
                bevelEnabled: false,
                detail: 0.2
            }
        ];
        
        lod.updateConfig({
            levels: gtx1060LODLevels,
            transitionZone: 2.0,     // Reduced transition zone
            updateFrequency: 30      // Update every 30 frames (2x less frequent)
        });
        
        console.log('✓ LOD system optimized for GTX 1060');
    }
    
    /**
     * Optimize frustum culling for GTX 1060
     */
    optimizeFrustumCulling() {
        if (!this.systems.frustumCuller) return;
        
        const fc = this.systems.frustumCuller;
        
        fc.updateConfig({
            enabled: true,
            margin: 0.5,           // Smaller margin for more aggressive culling
            updateFrequency: 3,    // Update every 3 frames for performance
            sphereCulling: true,
            aggressiveCulling: true,
            maxDistance: this.hardwareProfile.aggressiveCullingDist // 150
        });
        
        console.log('✓ Frustum culling optimized for GTX 1060');
    }
    
    /**
     * Configure performance monitor for GTX 1060 targets
     */
    configurePerformanceMonitor() {
        if (!this.systems.performanceMonitor) return;
        
        const pm = this.systems.performanceMonitor;
        
        // Update performance monitor with GTX 1060 specific thresholds
        pm.config.targetFPS = this.hardwareProfile.targetFPS;
        pm.config.minAcceptableFPS = this.hardwareProfile.adaptiveThreshold;
        pm.config.criticalFPS = this.hardwareProfile.criticalThreshold;
        pm.config.maxStreams = this.hardwareProfile.optimalStreamCount;
        pm.config.maxCharacters = this.hardwareProfile.optimalCharacters;
        pm.config.memoryWarningThreshold = this.hardwareProfile.memoryWarning;
        pm.config.memoryCriticalThreshold = this.hardwareProfile.memoryTarget;
        
        console.log('✓ Performance monitor configured for GTX 1060');
    }
    
    /**
     * Optimize post-processing for GTX 1060
     */
    optimizePostProcessing() {
        if (!this.systems.sceneManager) return;
        
        const sm = this.systems.sceneManager;
        
        // GTX 1060 optimized post-processing settings
        if (sm.setPostProcessingQuality) {
            sm.setPostProcessingQuality('medium'); // Reduced from high
        }
        
        // Reduce post-processing intensity
        if (sm.getPostProcessingManager) {
            const ppm = sm.getPostProcessingManager();
            if (ppm && ppm.updateConfig) {
                ppm.updateConfig({
                    bloomStrength: 0.8,      // Reduced from 1.0
                    bloomRadius: 0.6,        // Reduced from 0.8
                    bloomThreshold: 0.9,     // Increased threshold
                    depthOfFieldEnabled: false, // Disable for performance
                    samples: 8               // Reduced sample count
                });
            }
        }
        
        console.log('✓ Post-processing optimized for GTX 1060');
    }
    
    /**
     * Update performance monitoring and adaptive quality
     */
    update() {
        if (!this.state.isOptimized) return;
        
        this.state.framesSinceLastCheck++;
        
        // Check performance every 30 frames (0.5 seconds at 60fps)
        if (this.state.framesSinceLastCheck >= 30) {
            this.checkPerformance();
            this.checkMemoryPressure();
            this.state.framesSinceLastCheck = 0;
        }
    }
    
    /**
     * Check performance and apply adaptive quality if needed
     */
    checkPerformance() {
        if (!this.systems.performanceMonitor) return;
        
        const perfStats = this.systems.performanceMonitor.getStats();
        const avgFPS = perfStats.fps.average;
        const currentFPS = perfStats.fps.current;
        
        // Update performance history
        this.performanceHistory.fps.push(avgFPS);
        this.performanceHistory.frameTime.push(perfStats.frameTime.average);
        
        // Maintain history window
        if (this.performanceHistory.fps.length > this.performanceHistory.windowSize) {
            this.performanceHistory.fps.shift();
            this.performanceHistory.frameTime.shift();
        }
        
        // Determine performance level
        let newLevel = 'optimal';
        if (avgFPS < this.hardwareProfile.criticalThreshold) {
            newLevel = 'critical';
        } else if (avgFPS < this.hardwareProfile.adaptiveThreshold) {
            newLevel = 'poor';
        } else if (avgFPS < this.hardwareProfile.targetFPS * 0.95) {
            newLevel = 'fair';
        } else {
            newLevel = 'optimal';
        }
        
        // Apply adaptive quality if performance dropped
        if (newLevel !== this.state.performanceLevel) {
            console.log(`Performance level changed: ${this.state.performanceLevel} -> ${newLevel} (${avgFPS.toFixed(1)}fps)`);
            this.state.performanceLevel = newLevel;
            
            if (newLevel === 'poor' || newLevel === 'critical') {
                this.applyAdaptiveQuality(newLevel);
            } else if (newLevel === 'optimal' && this.state.adaptationsApplied.length > 0) {
                this.restoreQuality();
            }
        }
    }
    
    /**
     * Check memory pressure and apply optimizations if needed
     */
    checkMemoryPressure() {
        if (!this.systems.performanceMonitor) return;
        
        const memStats = this.systems.performanceMonitor.getStats().memory;
        const currentMemory = memStats.used;
        
        // Update memory history
        this.performanceHistory.memory.push(currentMemory);
        if (this.performanceHistory.memory.length > this.performanceHistory.windowSize) {
            this.performanceHistory.memory.shift();
        }
        
        // Determine memory pressure level
        let newPressure = 'normal';
        if (currentMemory > this.hardwareProfile.memoryTarget) {
            newPressure = 'critical';
        } else if (currentMemory > this.hardwareProfile.memoryWarning) {
            newPressure = 'warning';
        }
        
        // Apply memory optimizations if pressure increased
        if (newPressure !== this.state.memoryPressure) {
            console.log(`Memory pressure changed: ${this.state.memoryPressure} -> ${newPressure} (${(currentMemory / 1024 / 1024).toFixed(1)}MB)`);
            this.state.memoryPressure = newPressure;
            
            if (newPressure === 'warning' || newPressure === 'critical') {
                this.applyMemoryOptimizations(newPressure);
            }
        }
    }
    
    /**
     * Apply adaptive quality reductions based on performance
     */
    applyAdaptiveQuality(performanceLevel) {
        const urgency = performanceLevel === 'critical' ? 'high' : 'medium';
        const strategiesToApply = this.selectOptimizationStrategies(urgency);
        
        for (const strategy of strategiesToApply) {
            if (!this.state.adaptationsApplied.includes(strategy.name)) {
                this.applyOptimizationStrategy(strategy);
                this.state.adaptationsApplied.push(strategy.name);
            }
        }
        
        console.log(`Applied adaptive quality: ${this.state.adaptationsApplied.join(', ')}`);
    }
    
    /**
     * Apply memory optimizations
     */
    applyMemoryOptimizations(pressureLevel) {
        const strategies = this.strategies
            .filter(s => s.memoryImpact > 0.1)
            .sort((a, b) => b.memoryImpact - a.memoryImpact);
        
        const numToApply = pressureLevel === 'critical' ? 3 : 1;
        
        for (let i = 0; i < numToApply && i < strategies.length; i++) {
            const strategy = strategies[i];
            if (!this.state.adaptationsApplied.includes(strategy.name)) {
                this.applyOptimizationStrategy(strategy);
                this.state.adaptationsApplied.push(strategy.name);
            }
        }
        
        console.log(`Applied memory optimizations: ${this.state.adaptationsApplied.join(', ')}`);
    }
    
    /**
     * Select optimization strategies based on urgency
     */
    selectOptimizationStrategies(urgency) {
        const strategies = [...this.strategies].sort((a, b) => a.priority - b.priority);
        
        if (urgency === 'high') {
            return strategies.slice(0, 4); // Apply first 4 strategies
        } else {
            return strategies.slice(0, 2); // Apply first 2 strategies
        }
    }
    
    /**
     * Apply specific optimization strategy
     */
    applyOptimizationStrategy(strategy) {
        console.log(`Applying optimization strategy: ${strategy.name}`);
        
        switch (strategy.name) {
            case 'lod_distance_reduction':
                this.reduceLODDistances(0.8); // Reduce by 20%
                break;
                
            case 'culling_aggression':
                this.increaseCullingAggression();
                break;
                
            case 'stream_count_reduction':
                this.reduceStreamCount(0.8); // Reduce by 20%
                break;
                
            case 'character_limit_reduction':
                this.reduceCharacterLimit(0.85); // Reduce by 15%
                break;
                
            case 'post_processing_reduction':
                this.reducePostProcessing();
                break;
                
            case 'texture_quality_reduction':
                this.reduceTextureQuality();
                break;
                
            case 'geometry_simplification':
                this.simplifyGeometry();
                break;
        }
    }
    
    /**
     * Reduce LOD distances for earlier transitions
     */
    reduceLODDistances(factor) {
        if (!this.systems.lodManager) return;
        
        const lod = this.systems.lodManager;
        const newLevels = lod.config.levels.map(level => ({
            ...level,
            distance: level.distance * factor
        }));
        
        lod.updateConfig({ levels: newLevels });
        console.log(`LOD distances reduced by ${((1 - factor) * 100).toFixed(0)}%`);
    }
    
    /**
     * Increase frustum culling aggression
     */
    increaseCullingAggression() {
        if (!this.systems.frustumCuller) return;
        
        const fc = this.systems.frustumCuller;
        fc.updateConfig({
            margin: 0.2,           // More aggressive margin
            updateFrequency: 2,    // Update more frequently
            maxDistance: 100       // Reduce culling distance
        });
        
        console.log('Frustum culling aggression increased');
    }
    
    /**
     * Reduce stream count
     */
    reduceStreamCount(factor) {
        if (!this.systems.streamManager) return;
        
        const sm = this.systems.streamManager;
        const newTarget = Math.floor(sm.config.targetStreams * factor);
        
        sm.setTargetStreams(newTarget);
        console.log(`Stream target reduced to ${newTarget}`);
    }
    
    /**
     * Reduce character limit
     */
    reduceCharacterLimit(factor) {
        if (!this.systems.streamManager) return;
        
        const sm = this.systems.streamManager;
        const currentLimit = this.hardwareProfile.optimalCharacters;
        const newLimit = Math.floor(currentLimit * factor);
        
        if (sm.limitCharacters) {
            sm.limitCharacters(newLimit);
        }
        
        console.log(`Character limit reduced to ${newLimit}`);
    }
    
    /**
     * Reduce post-processing quality
     */
    reducePostProcessing() {
        if (!this.systems.sceneManager) return;
        
        const sm = this.systems.sceneManager;
        
        if (sm.setPostProcessingQuality) {
            sm.setPostProcessingQuality('low');
        }
        
        // Disable expensive effects
        if (sm.setBloomEnabled) {
            sm.setBloomEnabled(false);
        }
        
        console.log('Post-processing quality reduced');
    }
    
    /**
     * Reduce texture quality (placeholder - would need texture manager)
     */
    reduceTextureQuality() {
        console.log('Texture quality reduction applied (placeholder)');
    }
    
    /**
     * Simplify geometry (reduce LOD detail levels)
     */
    simplifyGeometry() {
        if (!this.systems.lodManager) return;
        
        const lod = this.systems.lodManager;
        const newLevels = lod.config.levels.map(level => ({
            ...level,
            detail: level.detail * 0.7,  // Reduce detail by 30%
            curveSegments: Math.max(1, level.curveSegments - 1)
        }));
        
        lod.updateConfig({ levels: newLevels });
        console.log('Geometry complexity reduced');
    }
    
    /**
     * Restore quality when performance improves
     */
    restoreQuality() {
        console.log('Performance improved, restoring quality...');
        
        // Re-apply base GTX 1060 configuration
        this.applyGTX1060Configuration();
        
        // Clear adaptations
        this.state.adaptationsApplied = [];
        
        console.log('Quality restored to GTX 1060 baseline');
    }
    
    /**
     * Get optimization statistics
     */
    getStats() {
        return {
            hardwareProfile: this.hardwareProfile,
            state: this.state,
            performanceHistory: {
                fps: {
                    current: this.performanceHistory.fps[this.performanceHistory.fps.length - 1] || 0,
                    average: this.performanceHistory.fps.length > 0 ? 
                        this.performanceHistory.fps.reduce((a, b) => a + b) / this.performanceHistory.fps.length : 0,
                    samples: this.performanceHistory.fps.length
                },
                memory: {
                    current: this.performanceHistory.memory[this.performanceHistory.memory.length - 1] || 0,
                    average: this.performanceHistory.memory.length > 0 ? 
                        this.performanceHistory.memory.reduce((a, b) => a + b) / this.performanceHistory.memory.length : 0,
                    samples: this.performanceHistory.memory.length
                }
            },
            adaptations: this.state.adaptationsApplied,
            lastOptimization: this.state.lastOptimization
        };
    }
    
    /**
     * Get performance summary for GTX 1060
     */
    getPerformanceSummary() {
        const stats = this.getStats();
        const memoryMB = (stats.performanceHistory.memory.current / 1024 / 1024).toFixed(1);
        
        return {
            profile: this.state.currentProfile,
            fps: `${stats.performanceHistory.fps.current.toFixed(1)} fps (target: ${this.hardwareProfile.targetFPS})`,
            memory: `${memoryMB}MB (target: <${(this.hardwareProfile.memoryTarget / 1024 / 1024).toFixed(0)}MB)`,
            performance: this.state.performanceLevel,
            memoryPressure: this.state.memoryPressure,
            adaptations: this.state.adaptationsApplied.length,
            optimized: this.state.isOptimized
        };
    }
    
    /**
     * Reset to unoptimized state
     */
    reset() {
        this.state = {
            isOptimized: false,
            currentProfile: 'unoptimized',
            memoryPressure: 'normal',
            performanceLevel: 'optimal',
            adaptationsApplied: [],
            lastOptimization: 0,
            framesSinceLastCheck: 0
        };
        
        this.performanceHistory = {
            fps: [],
            memory: [],
            frameTime: [],
            windowSize: 120
        };
        
        console.log('GTX 1060 Optimizer reset to unoptimized state');
    }
    
    /**
     * Dispose and cleanup
     */
    dispose() {
        this.reset();
        this.systems = null;
        console.log('GTX 1060 Optimizer disposed');
    }
}