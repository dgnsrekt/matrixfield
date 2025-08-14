import * as THREE from 'three';

export class QualityManager {
    constructor() {
        // Configuration
        this.config = {
            enabled: true,
            targetFPS: 60,
            minFPS: 30,
            maxFPS: 120,
            adjustmentInterval: 2000, // Check every 2 seconds
            fpsHistorySize: 10,
            aggressiveMode: false, // More aggressive quality adjustments
            
            // Quality adjustment thresholds
            thresholds: {
                excellent: 80,    // > 80% of target FPS
                good: 70,         // > 70% of target FPS
                acceptable: 60,   // > 60% of target FPS
                poor: 50,         // > 50% of target FPS
                critical: 30      // > 30% of target FPS
            },
            
            // Quality adjustment settings
            adjustments: {
                // Rendering quality
                pixelRatio: {
                    levels: [0.5, 0.75, 1.0, 1.25, 1.5],
                    current: 2, // Index in levels array
                    weight: 0.3
                },
                
                // Post-processing
                postProcessing: {
                    enabled: true,
                    bloomQuality: 'medium', // low, medium, high
                    depthOfFieldEnabled: true,
                    weight: 0.25
                },
                
                // LOD system
                lod: {
                    enabled: true,
                    aggressiveness: 1.0, // Multiplier for distance thresholds
                    updateFrequency: 60, // Frames between updates
                    weight: 0.2
                },
                
                // Frustum culling
                frustumCulling: {
                    enabled: true,
                    margin: 2.0,
                    updateFrequency: 30,
                    weight: 0.15
                },
                
                // Matrix rain system
                rainSystem: {
                    density: 120,
                    spawnRate: 10,
                    maxActive: 200,
                    weight: 0.1
                }
            }
        };
        
        // Performance monitoring
        this.performance = {
            fpsHistory: [],
            averageFPS: 60,
            minFPS: 60,
            maxFPS: 60,
            currentFPS: 60,
            frameTimeHistory: [],
            averageFrameTime: 16.67,
            
            // GPU performance estimates
            renderTime: 0,
            drawCalls: 0,
            triangles: 0,
            
            // Quality metrics
            qualityScore: 1.0,
            performanceRating: 'good',
            lastAdjustment: 0,
            adjustmentCount: 0
        };
        
        // System references (will be set by main application)
        this.systems = {
            renderer: null,
            sceneManager: null,
            matrixRainSystem: null,
            lodManager: null,
            frustumCuller: null,
            postProcessingManager: null
        };
        
        // Quality level definitions
        this.qualityLevels = {
            minimal: {
                name: 'Minimal',
                pixelRatio: 0.5,
                postProcessing: false,
                bloom: false,
                depthOfField: false,
                lodAggressiveness: 2.0,
                rainDensity: 50,
                rainSpawnRate: 5,
                maxActiveCharacters: 100
            },
            low: {
                name: 'Low',
                pixelRatio: 0.75,
                postProcessing: true,
                bloom: false,
                depthOfField: false,
                lodAggressiveness: 1.5,
                rainDensity: 80,
                rainSpawnRate: 7,
                maxActiveCharacters: 150
            },
            medium: {
                name: 'Medium',
                pixelRatio: 1.0,
                postProcessing: true,
                bloom: true,
                depthOfField: false,
                lodAggressiveness: 1.0,
                rainDensity: 120,
                rainSpawnRate: 10,
                maxActiveCharacters: 200
            },
            high: {
                name: 'High',
                pixelRatio: 1.25,
                postProcessing: true,
                bloom: true,
                depthOfField: true,
                lodAggressiveness: 0.8,
                rainDensity: 150,
                rainSpawnRate: 12,
                maxActiveCharacters: 250
            },
            ultra: {
                name: 'Ultra',
                pixelRatio: 1.5,
                postProcessing: true,
                bloom: true,
                depthOfField: true,
                lodAggressiveness: 0.6,
                rainDensity: 200,
                rainSpawnRate: 15,
                maxActiveCharacters: 300
            }
        };
        
        // Current quality state
        this.currentQuality = 'medium';
        this.targetQuality = 'medium';
        this.isAdjusting = false;
        
        // Timing
        this.lastCheck = Date.now();
        this.frameCount = 0;
        this.lastFrameTime = performance.now();
        
        console.log('QualityManager initialized');
    }
    
    // Initialize with system references
    initialize(systems) {
        this.systems = { ...this.systems, ...systems };
        
        // Get initial performance baseline
        this.performance.currentFPS = this.config.targetFPS;
        this.performance.averageFPS = this.config.targetFPS;
        
        // Set initial quality level
        this.applyQualityLevel(this.currentQuality);
        
        console.log(`Quality Manager initialized with target FPS: ${this.config.targetFPS}`);
        console.log(`Current quality level: ${this.currentQuality}`);
        
        return true;
    }
    
    // Update performance monitoring and quality adjustment
    update(deltaTime) {
        if (!this.config.enabled) return;
        
        this.frameCount++;
        const now = performance.now();
        const frameTime = now - this.lastFrameTime;
        this.lastFrameTime = now;
        
        // Calculate current FPS
        if (deltaTime > 0) {
            this.performance.currentFPS = 1000 / deltaTime;
        }
        
        // Add to history
        this.performance.fpsHistory.push(this.performance.currentFPS);
        this.performance.frameTimeHistory.push(frameTime);
        
        // Maintain history size
        if (this.performance.fpsHistory.length > this.config.fpsHistorySize) {
            this.performance.fpsHistory.shift();
            this.performance.frameTimeHistory.shift();
        }
        
        // Calculate statistics
        this.updatePerformanceStatistics();
        
        // Check if it's time to adjust quality
        const timeSinceLastCheck = now - this.lastCheck;
        if (timeSinceLastCheck >= this.config.adjustmentInterval) {
            this.checkAndAdjustQuality();
            this.lastCheck = now;
        }
        
        // Update quality rating
        this.updatePerformanceRating();
    }
    
    // Update performance statistics
    updatePerformanceStatistics() {
        if (this.performance.fpsHistory.length === 0) return;
        
        // Calculate averages
        const fpsSum = this.performance.fpsHistory.reduce((a, b) => a + b, 0);
        this.performance.averageFPS = fpsSum / this.performance.fpsHistory.length;
        
        const frameTimeSum = this.performance.frameTimeHistory.reduce((a, b) => a + b, 0);
        this.performance.averageFrameTime = frameTimeSum / this.performance.frameTimeHistory.length;
        
        // Calculate min/max
        this.performance.minFPS = Math.min(...this.performance.fpsHistory);
        this.performance.maxFPS = Math.max(...this.performance.fpsHistory);
        
        // Update quality score (0.0 to 1.0)
        const targetRatio = this.performance.averageFPS / this.config.targetFPS;
        this.performance.qualityScore = Math.min(1.0, Math.max(0.0, targetRatio));
    }
    
    // Update performance rating
    updatePerformanceRating() {
        const fpsRatio = this.performance.averageFPS / this.config.targetFPS;
        const fpsPercent = fpsRatio * 100;
        
        if (fpsPercent >= this.config.thresholds.excellent) {
            this.performance.performanceRating = 'excellent';
        } else if (fpsPercent >= this.config.thresholds.good) {
            this.performance.performanceRating = 'good';
        } else if (fpsPercent >= this.config.thresholds.acceptable) {
            this.performance.performanceRating = 'acceptable';
        } else if (fpsPercent >= this.config.thresholds.poor) {
            this.performance.performanceRating = 'poor';
        } else {
            this.performance.performanceRating = 'critical';
        }
    }
    
    // Check if quality adjustment is needed
    checkAndAdjustQuality() {
        if (this.isAdjusting || this.performance.fpsHistory.length < 3) {
            return;
        }
        
        const currentFPS = this.performance.averageFPS;
        const targetFPS = this.config.targetFPS;
        const fpsRatio = currentFPS / targetFPS;
        
        let targetQuality = this.currentQuality;
        let shouldAdjust = false;
        
        // Determine if we need to adjust quality
        if (fpsRatio < 0.6) {
            // Performance is poor, reduce quality
            targetQuality = this.getLowerQualityLevel(this.currentQuality);
            shouldAdjust = targetQuality !== this.currentQuality;
            
            if (shouldAdjust) {
                console.log(`Performance poor (${currentFPS.toFixed(1)} FPS), reducing quality to ${targetQuality}`);
            }
        } else if (fpsRatio > 0.85 && this.performance.minFPS > targetFPS * 0.8) {
            // Performance is good and stable, try increasing quality
            targetQuality = this.getHigherQualityLevel(this.currentQuality);
            shouldAdjust = targetQuality !== this.currentQuality;
            
            if (shouldAdjust) {
                console.log(`Performance excellent (${currentFPS.toFixed(1)} FPS), increasing quality to ${targetQuality}`);
            }
        }
        
        // Apply quality adjustment
        if (shouldAdjust) {
            this.adjustQuality(targetQuality);
        }
    }
    
    // Get lower quality level
    getLowerQualityLevel(current) {
        const levels = ['minimal', 'low', 'medium', 'high', 'ultra'];
        const currentIndex = levels.indexOf(current);
        return currentIndex > 0 ? levels[currentIndex - 1] : current;
    }
    
    // Get higher quality level
    getHigherQualityLevel(current) {
        const levels = ['minimal', 'low', 'medium', 'high', 'ultra'];
        const currentIndex = levels.indexOf(current);
        return currentIndex < levels.length - 1 ? levels[currentIndex + 1] : current;
    }
    
    // Apply quality adjustment
    adjustQuality(newQuality) {
        if (this.isAdjusting || newQuality === this.currentQuality) {
            return;
        }
        
        this.isAdjusting = true;
        this.targetQuality = newQuality;
        
        try {
            this.applyQualityLevel(newQuality);
            this.currentQuality = newQuality;
            this.performance.adjustmentCount++;
            this.performance.lastAdjustment = Date.now();
            
            console.log(`Quality adjusted to ${newQuality} (adjustment #${this.performance.adjustmentCount})`);
        } catch (error) {
            console.error('Failed to adjust quality:', error);
        } finally {
            this.isAdjusting = false;
        }
        
        // Clear FPS history to get fresh measurements
        this.performance.fpsHistory.length = 0;
        this.performance.frameTimeHistory.length = 0;
    }
    
    // Apply specific quality level settings
    applyQualityLevel(qualityLevel) {
        const settings = this.qualityLevels[qualityLevel];
        if (!settings) {
            console.warn(`Unknown quality level: ${qualityLevel}`);
            return;
        }
        
        try {
            // Update renderer pixel ratio
            if (this.systems.renderer) {
                this.systems.renderer.setPixelRatio(
                    Math.min(settings.pixelRatio, window.devicePixelRatio)
                );
            }
            
            // Update post-processing settings
            if (this.systems.postProcessingManager) {
                this.systems.postProcessingManager.setEnabled(settings.postProcessing);
                this.systems.postProcessingManager.setBloomEnabled(settings.bloom);
                this.systems.postProcessingManager.setDepthOfFieldEnabled(settings.depthOfField);
            } else if (this.systems.sceneManager) {
                this.systems.sceneManager.setPostProcessingEnabled(settings.postProcessing);
                this.systems.sceneManager.setBloomEnabled(settings.bloom);
                this.systems.sceneManager.setDepthOfFieldEnabled(settings.depthOfField);
            }
            
            // Update LOD system
            if (this.systems.lodManager) {
                this.systems.lodManager.updateConfig({
                    enabled: true,
                    levels: this.systems.lodManager.config.levels.map(level => ({
                        ...level,
                        distance: level.distance * settings.lodAggressiveness
                    }))
                });
            }
            
            // Update Matrix rain system
            if (this.systems.matrixRainSystem) {
                this.systems.matrixRainSystem.updateConfig({
                    targetDensity: settings.rainDensity,
                    spawnRate: settings.rainSpawnRate,
                    maxActiveCharacters: settings.maxActiveCharacters
                });
            }
            
            // Update instanced renderer limits
            if (this.systems.instancedRenderer) {
                this.systems.instancedRenderer.updateConfig({
                    maxInstancesPerBatch: settings.maxActiveCharacters
                });
            }
            
        } catch (error) {
            console.error(`Failed to apply quality level ${qualityLevel}:`, error);
        }
    }
    
    // Force specific quality level
    setQualityLevel(qualityLevel) {
        if (!this.qualityLevels[qualityLevel]) {
            console.warn(`Invalid quality level: ${qualityLevel}`);
            return false;
        }
        
        this.adjustQuality(qualityLevel);
        return true;
    }
    
    // Enable/disable automatic quality adjustment
    setEnabled(enabled) {
        this.config.enabled = enabled;
        console.log(`Automatic quality adjustment ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Update target FPS
    setTargetFPS(fps) {
        this.config.targetFPS = Math.max(30, Math.min(120, fps));
        console.log(`Target FPS updated to ${this.config.targetFPS}`);
        
        // Clear history for fresh measurements
        this.performance.fpsHistory.length = 0;
    }
    
    // Get current performance information
    getPerformanceInfo() {
        return {
            fps: {
                current: this.performance.currentFPS,
                average: this.performance.averageFPS,
                min: this.performance.minFPS,
                max: this.performance.maxFPS,
                target: this.config.targetFPS
            },
            quality: {
                current: this.currentQuality,
                target: this.targetQuality,
                score: this.performance.qualityScore,
                rating: this.performance.performanceRating
            },
            system: {
                enabled: this.config.enabled,
                adjustmentCount: this.performance.adjustmentCount,
                lastAdjustment: this.performance.lastAdjustment,
                isAdjusting: this.isAdjusting
            }
        };
    }
    
    // Get available quality levels
    getQualityLevels() {
        return Object.keys(this.qualityLevels);
    }
    
    // Get detailed stats
    getDetailedStats() {
        return {
            performance: this.performance,
            config: this.config,
            qualityLevels: this.qualityLevels,
            currentQuality: this.currentQuality,
            systems: Object.keys(this.systems).filter(key => this.systems[key] !== null)
        };
    }
    
    // Force performance benchmark
    runBenchmark(duration = 5000) {
        return new Promise((resolve) => {
            console.log(`Starting performance benchmark (${duration}ms)`);
            
            const startTime = Date.now();
            const initialQuality = this.currentQuality;
            const results = {};
            
            // Disable automatic adjustments during benchmark
            const wasEnabled = this.config.enabled;
            this.config.enabled = false;
            
            const testQuality = (quality, callback) => {
                this.applyQualityLevel(quality);
                this.performance.fpsHistory.length = 0;
                
                const testStart = Date.now();
                const checkInterval = setInterval(() => {
                    if (Date.now() - testStart >= 1000) { // 1 second per quality level
                        clearInterval(checkInterval);
                        
                        results[quality] = {
                            averageFPS: this.performance.averageFPS,
                            minFPS: this.performance.minFPS,
                            maxFPS: this.performance.maxFPS,
                            stability: this.performance.maxFPS - this.performance.minFPS
                        };
                        
                        callback();
                    }
                }, 100);
            };
            
            // Test each quality level
            const qualities = ['minimal', 'low', 'medium', 'high', 'ultra'];
            let currentIndex = 0;
            
            const testNext = () => {
                if (currentIndex >= qualities.length) {
                    // Restore settings
                    this.applyQualityLevel(initialQuality);
                    this.currentQuality = initialQuality;
                    this.config.enabled = wasEnabled;
                    
                    console.log('Benchmark completed:', results);
                    resolve(results);
                    return;
                }
                
                testQuality(qualities[currentIndex], () => {
                    currentIndex++;
                    testNext();
                });
            };
            
            testNext();
        });
    }
    
    // Update configuration
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('QualityManager configuration updated');
    }
    
    // Dispose quality manager
    dispose() {
        this.config.enabled = false;
        this.performance.fpsHistory.length = 0;
        this.performance.frameTimeHistory.length = 0;
        
        console.log('QualityManager disposed');
    }
}