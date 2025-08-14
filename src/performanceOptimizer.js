export class PerformanceOptimizer {
    constructor(options = {}) {
        this.config = {
            // Performance targets
            targetFPS: 60,
            minimumFPS: 30,
            criticalFPS: 20,
            
            // Monitoring intervals
            monitoringInterval: 1000, // 1 second
            performanceHistorySize: 30, // Keep 30 seconds of history
            
            // Optimization thresholds
            optimizationTriggerThreshold: 0.8, // Trigger at 80% of target FPS
            aggressiveOptimizationThreshold: 0.6, // Aggressive at 60% of target FPS
            
            // LOD (Level of Detail) settings
            enableLOD: true,
            lodDistanceThresholds: {
                near: 20,    // Full detail
                medium: 40,  // Reduced detail
                far: 80      // Minimal detail
            },
            
            // Adaptive quality settings
            enableAdaptiveQuality: true,
            qualityLevels: {
                ultra: {
                    characterDensity: 1.0,
                    rotationComplexity: 1.0,
                    materialComplexity: 1.0,
                    effectsLevel: 1.0
                },
                high: {
                    characterDensity: 0.85,
                    rotationComplexity: 0.9,
                    materialComplexity: 0.9,
                    effectsLevel: 0.8
                },
                medium: {
                    characterDensity: 0.7,
                    rotationComplexity: 0.7,
                    materialComplexity: 0.8,
                    effectsLevel: 0.6
                },
                low: {
                    characterDensity: 0.5,
                    rotationComplexity: 0.5,
                    materialComplexity: 0.6,
                    effectsLevel: 0.4
                },
                minimal: {
                    characterDensity: 0.3,
                    rotationComplexity: 0.3,
                    materialComplexity: 0.4,
                    effectsLevel: 0.2
                }
            },
            
            // Memory management
            enableMemoryOptimization: true,
            memoryThresholds: {
                warning: 100 * 1024 * 1024,  // 100MB
                critical: 200 * 1024 * 1024  // 200MB
            },
            
            // Performance recovery settings
            enableAutoRecovery: true,
            recoverySteps: [
                'reduceDensity',
                'simplifyRotations',
                'reduceMaterialComplexity',
                'disableEffects',
                'emergencyCleanup'
            ],
            
            ...options
        };
        
        // Performance tracking
        this.performanceHistory = [];
        this.currentPerformance = {
            fps: 60,
            frameTime: 16.67,
            cpuUsage: 0,
            memoryUsage: 0,
            gpuMemory: 0,
            renderCalls: 0,
            triangleCount: 0
        };
        
        // Quality state
        this.currentQualityLevel = 'ultra';
        this.previousQualityLevel = 'ultra';
        this.qualityChangeTime = 0;
        
        // Optimization state
        this.isOptimizing = false;
        this.optimizationStep = 0;
        this.lastOptimizationTime = 0;
        this.optimizationHistory = [];
        
        // Statistics
        this.stats = {
            totalOptimizations: 0,
            qualityChanges: 0,
            performanceRecoveries: 0,
            memoryCleanups: 0,
            lodAdjustments: 0,
            emergencyMeasures: 0
        };
        
        // System references (to be set by external systems)
        this.systemReferences = {
            characterPool: null,
            movementSystem: null,
            rotationSystem: null,
            speedLayerSystem: null,
            materialManager: null,
            renderer: null
        };
        
        // Monitoring intervals
        this.monitoringTimer = null;
        
        console.log('PerformanceOptimizer initialized');
        this.startMonitoring();
    }
    
    // Set references to other systems for optimization control
    setSystemReferences(systems) {
        this.systemReferences = { ...this.systemReferences, ...systems };
        console.log('System references set for performance optimization');
    }
    
    // Start performance monitoring
    startMonitoring() {
        this.stopMonitoring(); // Ensure no duplicate timers
        
        this.monitoringTimer = setInterval(() => {
            this.updatePerformanceMetrics();
            this.analyzePerformance();
        }, this.config.monitoringInterval);
        
        console.log('Performance monitoring started');
    }
    
    // Stop performance monitoring
    stopMonitoring() {
        if (this.monitoringTimer) {
            clearInterval(this.monitoringTimer);
            this.monitoringTimer = null;
        }
    }
    
    // Update current performance metrics
    updatePerformanceMetrics() {
        // Get performance data from various sources
        this.updateFPSMetrics();
        this.updateMemoryMetrics();
        this.updateRenderMetrics();
        
        // Add to history
        this.addToPerformanceHistory();
    }
    
    // Update FPS and frame time metrics
    updateFPSMetrics() {
        // This would typically get data from the animation loop
        if (this.systemReferences.animationLoop) {
            const perfStats = this.systemReferences.animationLoop.getPerformanceStats();
            this.currentPerformance.fps = perfStats.currentFPS || 60;
            this.currentPerformance.frameTime = perfStats.frameTime || 16.67;
        }
    }
    
    // Update memory usage metrics
    updateMemoryMetrics() {
        if (performance.memory) {
            this.currentPerformance.memoryUsage = performance.memory.usedJSHeapSize;
            this.currentPerformance.totalMemory = performance.memory.totalJSHeapSize;
            this.currentPerformance.memoryLimit = performance.memory.jsHeapSizeLimit;
        }
        
        // Estimate GPU memory (approximate)
        this.estimateGPUMemory();
    }
    
    // Update render-related metrics
    updateRenderMetrics() {
        if (this.systemReferences.renderer && this.systemReferences.renderer.info) {
            const info = this.systemReferences.renderer.info;
            this.currentPerformance.renderCalls = info.render.calls;
            this.currentPerformance.triangleCount = info.render.triangles;
        }
    }
    
    // Estimate GPU memory usage
    estimateGPUMemory() {
        let estimatedGPUMemory = 0;
        
        // Estimate based on character count and material complexity
        if (this.systemReferences.characterPool) {
            const activeCharacters = this.systemReferences.characterPool.getActiveCharacterCount();
            const avgGeometrySize = 5000; // Rough estimate per character
            const avgTextureSize = 1024 * 1024; // 1MB per character texture
            
            estimatedGPUMemory = activeCharacters * (avgGeometrySize + avgTextureSize);
        }
        
        this.currentPerformance.gpuMemory = estimatedGPUMemory;
    }
    
    // Add current performance to history
    addToPerformanceHistory() {
        const performanceSnapshot = {
            ...this.currentPerformance,
            timestamp: Date.now(),
            qualityLevel: this.currentQualityLevel
        };
        
        this.performanceHistory.push(performanceSnapshot);
        
        // Limit history size
        if (this.performanceHistory.length > this.config.performanceHistorySize) {
            this.performanceHistory.shift();
        }
    }
    
    // Analyze performance and trigger optimizations if needed
    analyzePerformance() {
        const fps = this.currentPerformance.fps;
        const targetFPS = this.config.targetFPS;
        const performanceRatio = fps / targetFPS;
        
        // Check if optimization is needed
        if (performanceRatio < this.config.optimizationTriggerThreshold) {
            this.triggerOptimization(performanceRatio);
        } else if (performanceRatio > 1.1 && this.currentQualityLevel !== 'ultra') {
            // Performance is good, consider upgrading quality
            this.considerQualityUpgrade();
        }
        
        // Check memory thresholds
        this.checkMemoryThresholds();
        
        // Update LOD based on performance
        if (this.config.enableLOD) {
            this.updateLODSettings(performanceRatio);
        }
    }
    
    // Trigger performance optimization
    triggerOptimization(performanceRatio) {
        if (this.isOptimizing && Date.now() - this.lastOptimizationTime < 2000) {
            return; // Don't optimize too frequently
        }
        
        this.isOptimizing = true;
        this.lastOptimizationTime = Date.now();
        
        console.log(`Performance optimization triggered. FPS: ${this.currentPerformance.fps.toFixed(1)}, Ratio: ${performanceRatio.toFixed(2)}`);
        
        if (performanceRatio < this.config.aggressiveOptimizationThreshold) {
            this.performAggressiveOptimization();
        } else {
            this.performGentleOptimization();
        }
        
        this.stats.totalOptimizations++;
        this.optimizationHistory.push({
            timestamp: Date.now(),
            reason: 'low_fps',
            performanceRatio: performanceRatio,
            actionsTaken: []
        });
        
        // Reset optimization flag after a delay
        setTimeout(() => {
            this.isOptimizing = false;
        }, 1000);
    }
    
    // Perform gentle optimization
    performGentleOptimization() {
        const actions = [];
        
        // Step down one quality level
        const qualityLevels = Object.keys(this.config.qualityLevels);
        const currentIndex = qualityLevels.indexOf(this.currentQualityLevel);
        
        if (currentIndex < qualityLevels.length - 1) {
            this.setQualityLevel(qualityLevels[currentIndex + 1]);
            actions.push('quality_downgrade');
        }
        
        // Reduce character density slightly
        this.adjustCharacterDensity(0.9);
        actions.push('density_reduction');
        
        console.log('Gentle optimization applied:', actions);
    }
    
    // Perform aggressive optimization
    performAggressiveOptimization() {
        const actions = [];
        
        // Jump to low quality immediately
        if (this.currentQualityLevel !== 'low' && this.currentQualityLevel !== 'minimal') {
            this.setQualityLevel('low');
            actions.push('aggressive_quality_downgrade');
        }
        
        // Significantly reduce character density
        this.adjustCharacterDensity(0.7);
        actions.push('aggressive_density_reduction');
        
        // Simplify rotations
        this.simplifyRotations();
        actions.push('rotation_simplification');
        
        // If still critical, apply emergency measures
        if (this.currentPerformance.fps < this.config.criticalFPS) {
            this.applyEmergencyMeasures();
            actions.push('emergency_measures');
        }
        
        console.log('Aggressive optimization applied:', actions);
    }
    
    // Consider upgrading quality when performance is good
    considerQualityUpgrade() {
        // Don't upgrade too soon after a downgrade
        if (Date.now() - this.qualityChangeTime < 5000) return;
        
        const qualityLevels = Object.keys(this.config.qualityLevels);
        const currentIndex = qualityLevels.indexOf(this.currentQualityLevel);
        
        if (currentIndex > 0) {
            // Check if performance has been stable
            const recentHistory = this.performanceHistory.slice(-5);
            const avgFPS = recentHistory.reduce((sum, p) => sum + p.fps, 0) / recentHistory.length;
            
            if (avgFPS > this.config.targetFPS * 1.15) {
                this.setQualityLevel(qualityLevels[currentIndex - 1]);
                console.log('Quality upgraded due to good performance');
            }
        }
    }
    
    // Set quality level and apply optimizations
    setQualityLevel(qualityLevel) {
        if (!this.config.qualityLevels[qualityLevel]) {
            console.warn('Invalid quality level:', qualityLevel);
            return false;
        }
        
        this.previousQualityLevel = this.currentQualityLevel;
        this.currentQualityLevel = qualityLevel;
        this.qualityChangeTime = Date.now();
        
        const qualitySettings = this.config.qualityLevels[qualityLevel];
        
        // Apply quality settings to various systems
        this.applyQualitySettings(qualitySettings);
        
        this.stats.qualityChanges++;
        console.log(`Quality level set to: ${qualityLevel}`);
        
        return true;
    }
    
    // Apply quality settings to all systems
    applyQualitySettings(qualitySettings) {
        // Adjust character density
        if (this.systemReferences.characterPool) {
            const densityMultiplier = qualitySettings.characterDensity;
            this.adjustCharacterDensity(densityMultiplier);
        }
        
        // Adjust rotation complexity
        if (this.systemReferences.rotationSystem) {
            const rotationMultiplier = qualitySettings.rotationComplexity;
            this.systemReferences.rotationSystem.setGlobalRotationMultiplier(rotationMultiplier);
        }
        
        // Adjust material complexity
        if (this.systemReferences.materialManager) {
            this.adjustMaterialComplexity(qualitySettings.materialComplexity);
        }
        
        // Adjust effects level
        this.adjustEffectsLevel(qualitySettings.effectsLevel);
    }
    
    // Adjust character density
    adjustCharacterDensity(multiplier) {
        if (this.systemReferences.characterPool && this.systemReferences.spawnController) {
            // Adjust spawn rate and target density
            const spawnController = this.systemReferences.spawnController;
            if (spawnController.updateConfig) {
                spawnController.updateConfig({
                    baseSpawnRate: spawnController.config.baseSpawnRate * multiplier,
                    targetDensity: spawnController.config.targetDensity * multiplier
                });
            }
        }
    }
    
    // Simplify rotations for performance
    simplifyRotations() {
        if (this.systemReferences.rotationSystem) {
            this.systemReferences.rotationSystem.updateConfig({
                enableWobble: false,
                enableTumbling: false,
                enableSmoothing: false
            });
        }
    }
    
    // Adjust material complexity
    adjustMaterialComplexity(multiplier) {
        // This would adjust material settings like emissive intensity, etc.
        if (this.systemReferences.materialManager) {
            // Implementation would depend on MaterialManager API
            console.log(`Material complexity adjusted by factor: ${multiplier}`);
        }
    }
    
    // Adjust effects level
    adjustEffectsLevel(multiplier) {
        // This would control post-processing effects, particle systems, etc.
        console.log(`Effects level adjusted by factor: ${multiplier}`);
    }
    
    // Check memory usage thresholds
    checkMemoryThresholds() {
        const memoryUsage = this.currentPerformance.memoryUsage;
        const { warning, critical } = this.config.memoryThresholds;
        
        if (memoryUsage > critical) {
            this.performMemoryCleanup(true); // Aggressive cleanup
        } else if (memoryUsage > warning) {
            this.performMemoryCleanup(false); // Gentle cleanup
        }
    }
    
    // Perform memory cleanup
    performMemoryCleanup(aggressive = false) {
        console.log(`Performing ${aggressive ? 'aggressive' : 'gentle'} memory cleanup`);
        
        // Clean up character pool
        if (this.systemReferences.characterPool) {
            // Implementation would depend on CharacterPool API
            // this.systemReferences.characterPool.cleanup(aggressive);
        }
        
        // Force garbage collection if available
        if (window.gc && aggressive) {
            window.gc();
        }
        
        this.stats.memoryCleanups++;
    }
    
    // Update LOD settings based on performance
    updateLODSettings(performanceRatio) {
        if (!this.config.enableLOD) return;
        
        // Adjust LOD distance thresholds based on performance
        const lodMultiplier = Math.max(0.5, performanceRatio);
        
        const adjustedThresholds = {
            near: this.config.lodDistanceThresholds.near * lodMultiplier,
            medium: this.config.lodDistanceThresholds.medium * lodMultiplier,
            far: this.config.lodDistanceThresholds.far * lodMultiplier
        };
        
        // Apply to systems that support LOD
        if (this.systemReferences.rotationSystem) {
            this.systemReferences.rotationSystem.updateConfig({
                lodDistanceThreshold: adjustedThresholds.medium
            });
        }
        
        this.stats.lodAdjustments++;
    }
    
    // Apply emergency performance measures
    applyEmergencyMeasures() {
        console.log('Applying emergency performance measures');
        
        // Set to minimal quality
        this.setQualityLevel('minimal');
        
        // Drastically reduce character count
        this.adjustCharacterDensity(0.3);
        
        // Disable all non-essential features
        if (this.systemReferences.rotationSystem) {
            this.systemReferences.rotationSystem.updateConfig({
                enableRotation: false
            });
        }
        
        // Force aggressive memory cleanup
        this.performMemoryCleanup(true);
        
        this.stats.emergencyMeasures++;
    }
    
    // Get comprehensive performance report
    getPerformanceReport() {
        const recentHistory = this.performanceHistory.slice(-10);
        const avgFPS = recentHistory.length > 0 ? 
            recentHistory.reduce((sum, p) => sum + p.fps, 0) / recentHistory.length : 0;
        
        return {
            current: { ...this.currentPerformance },
            averageFPS: avgFPS,
            qualityLevel: this.currentQualityLevel,
            stats: { ...this.stats },
            history: [...this.performanceHistory],
            optimizations: [...this.optimizationHistory],
            systemHealth: this.getSystemHealth()
        };
    }
    
    // Get system health assessment
    getSystemHealth() {
        const fps = this.currentPerformance.fps;
        const targetFPS = this.config.targetFPS;
        const memoryRatio = this.currentPerformance.memoryUsage / this.config.memoryThresholds.critical;
        
        if (fps < this.config.criticalFPS || memoryRatio > 1) {
            return 'critical';
        } else if (fps < this.config.minimumFPS || memoryRatio > 0.8) {
            return 'warning';
        } else if (fps >= targetFPS * 0.9) {
            return 'excellent';
        } else {
            return 'good';
        }
    }
    
    // Manual optimization controls
    forceOptimization() {
        this.triggerOptimization(0.5); // Force optimization
    }
    
    resetToOptimalQuality() {
        this.setQualityLevel('ultra');
        console.log('Quality reset to optimal level');
    }
    
    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('PerformanceOptimizer configuration updated');
    }
    
    // Cleanup and disposal
    dispose() {
        this.stopMonitoring();
        this.performanceHistory.length = 0;
        this.optimizationHistory.length = 0;
        
        // Reset system references
        this.systemReferences = {
            characterPool: null,
            movementSystem: null,
            rotationSystem: null,
            speedLayerSystem: null,
            materialManager: null,
            renderer: null
        };
        
        console.log('PerformanceOptimizer disposed');
    }
}