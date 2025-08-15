import * as THREE from 'three';

export class PerformancePresets {
    constructor() {
        // Available presets with detailed configurations
        this.presets = {
            'potato': {
                name: 'Potato Mode',
                description: 'Minimum quality for very low-end hardware',
                targetFPS: 30,
                icon: '🥔',
                settings: {
                    rendering: {
                        pixelRatio: 0.4,
                        antialias: false,
                        shadowMap: false,
                        logarithmicDepthBuffer: false
                    },
                    postProcessing: {
                        enabled: false,
                        bloom: false,
                        depthOfField: false,
                        fxaa: false
                    },
                    matrixRain: {
                        density: 30,
                        spawnRate: 3,
                        maxActiveCharacters: 50,
                        poolSize: 100
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 3.0,
                        levels: [
                            { name: 'minimal', distance: 10, curveSegments: 1, detail: 0.1 },
                            { name: 'low', distance: Infinity, curveSegments: 1, detail: 0.1 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 0.5,
                        updateFrequency: 15
                    },
                    instancedRendering: {
                        enabled: false, // Too expensive for potato mode
                        maxInstancesPerBatch: 50
                    },
                    motionBlur: {
                        enabled: false,
                        characterTrails: { enabled: false }
                    },
                    qualityAdjustment: {
                        enabled: true,
                        targetFPS: 30,
                        aggressiveMode: true
                    }
                }
            },

            'low': {
                name: 'Low Quality',
                description: 'Basic quality for entry-level hardware',
                targetFPS: 45,
                icon: '📱',
                settings: {
                    rendering: {
                        pixelRatio: 0.6,
                        antialias: false,
                        shadowMap: false,
                        logarithmicDepthBuffer: false
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: false,
                        depthOfField: false,
                        fxaa: true
                    },
                    matrixRain: {
                        density: 60,
                        spawnRate: 5,
                        maxActiveCharacters: 100,
                        poolSize: 150
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 2.0,
                        levels: [
                            { name: 'low', distance: 15, curveSegments: 1, detail: 0.3 },
                            { name: 'minimal', distance: 40, curveSegments: 1, detail: 0.2 },
                            { name: 'minimal', distance: Infinity, curveSegments: 1, detail: 0.1 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 1.0,
                        updateFrequency: 20
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 100
                    },
                    motionBlur: {
                        enabled: false,
                        characterTrails: { enabled: false }
                    },
                    qualityAdjustment: {
                        enabled: true,
                        targetFPS: 45,
                        aggressiveMode: true
                    }
                }
            },

            'medium': {
                name: 'Medium Quality',
                description: 'Balanced quality and performance',
                targetFPS: 60,
                icon: '💻',
                settings: {
                    rendering: {
                        pixelRatio: 1.0,
                        antialias: true,
                        shadowMap: true,
                        logarithmicDepthBuffer: false
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: true,
                        depthOfField: false,
                        fxaa: true
                    },
                    matrixRain: {
                        density: 120,
                        spawnRate: 10,
                        maxActiveCharacters: 200,
                        poolSize: 250
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 1.0,
                        levels: [
                            { name: 'high', distance: 15, curveSegments: 4, detail: 0.8 },
                            { name: 'medium', distance: 30, curveSegments: 2, detail: 0.6 },
                            { name: 'low', distance: 50, curveSegments: 1, detail: 0.4 },
                            { name: 'minimal', distance: Infinity, curveSegments: 1, detail: 0.2 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 2.0,
                        updateFrequency: 30
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 200
                    },
                    motionBlur: {
                        enabled: true,
                        strength: 0.6,
                        characterTrails: {
                            enabled: true,
                            maxTrailLength: 4,
                            opacityFalloff: 0.8
                        }
                    },
                    qualityAdjustment: {
                        enabled: true,
                        targetFPS: 60,
                        aggressiveMode: false
                    }
                }
            },

            'gtx1060': {
                name: 'GTX 1060 Optimized',
                description: 'Optimized for GTX 1060 - 60fps target with <200MB memory',
                targetFPS: 60,
                icon: '🎯',
                settings: {
                    rendering: {
                        pixelRatio: 1.0,
                        antialias: true,
                        shadowMap: true,
                        logarithmicDepthBuffer: false
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: true,
                        depthOfField: false,  // Disabled for performance
                        fxaa: true
                    },
                    matrixRain: {
                        density: 100,          // Optimized for GTX 1060
                        spawnRate: 8,
                        maxActiveCharacters: 275,  // Task 6.5 optimized limit
                        poolSize: 200
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 1.2,   // More aggressive than medium
                        levels: [
                            { name: 'high', distance: 25, curveSegments: 3, detail: 0.9 },
                            { name: 'medium', distance: 45, curveSegments: 2, detail: 0.6 },
                            { name: 'low', distance: 70, curveSegments: 1, detail: 0.4 },
                            { name: 'minimal', distance: 120, curveSegments: 1, detail: 0.2 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 0.5,           // Aggressive culling for performance
                        updateFrequency: 3,    // Frequent updates
                        aggressiveCulling: true,
                        maxDistance: 150
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 150
                    },
                    motionBlur: {
                        enabled: true,
                        characterTrails: {
                            enabled: true,
                            maxTrailLength: 3,     // Reduced for performance
                            opacityFalloff: 0.9
                        }
                    },
                    qualityAdjustment: {
                        enabled: true,
                        targetFPS: 60,
                        adaptiveThreshold: 58,     // Task 6.5 requirement
                        criticalThreshold: 50,
                        aggressiveMode: false
                    },
                    streams: {
                        maxStreams: 25,            // GTX 1060 optimized
                        targetStreams: 20,
                        charactersPerStream: { min: 8, max: 11 }
                    },
                    memory: {
                        target: 200 * 1024 * 1024,   // 200MB target
                        warning: 180 * 1024 * 1024,  // 180MB warning
                        optimizeTextures: true,
                        optimizeGeometry: true
                    }
                }
            },

            'high': {
                name: 'High Quality',
                description: 'Enhanced visuals for modern hardware',
                targetFPS: 60,
                icon: '🖥️',
                settings: {
                    rendering: {
                        pixelRatio: 1.25,
                        antialias: true,
                        shadowMap: true,
                        logarithmicDepthBuffer: true
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: true,
                        depthOfField: true,
                        fxaa: true
                    },
                    matrixRain: {
                        density: 180,
                        spawnRate: 15,
                        maxActiveCharacters: 300,
                        poolSize: 400
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 0.7,
                        levels: [
                            { name: 'ultra', distance: 15, curveSegments: 8, detail: 1.0 },
                            { name: 'high', distance: 30, curveSegments: 4, detail: 0.8 },
                            { name: 'medium', distance: 50, curveSegments: 2, detail: 0.6 },
                            { name: 'low', distance: 75, curveSegments: 1, detail: 0.4 },
                            { name: 'minimal', distance: Infinity, curveSegments: 1, detail: 0.2 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 2.5,
                        updateFrequency: 60
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 300
                    },
                    motionBlur: {
                        enabled: true,
                        strength: 0.8,
                        characterTrails: {
                            enabled: true,
                            maxTrailLength: 8,
                            opacityFalloff: 0.7,
                            scaleFalloff: 0.9
                        }
                    },
                    qualityAdjustment: {
                        enabled: true,
                        targetFPS: 60,
                        aggressiveMode: false
                    }
                }
            },

            'ultra': {
                name: 'Ultra Quality',
                description: 'Maximum quality for high-end hardware',
                targetFPS: 60,
                icon: '🎮',
                settings: {
                    rendering: {
                        pixelRatio: 1.5,
                        antialias: true,
                        shadowMap: true,
                        logarithmicDepthBuffer: true
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: true,
                        depthOfField: true,
                        fxaa: true
                    },
                    matrixRain: {
                        density: 250,
                        spawnRate: 20,
                        maxActiveCharacters: 400,
                        poolSize: 500
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 0.5,
                        levels: [
                            { name: 'ultra', distance: 20, curveSegments: 8, detail: 1.0 },
                            { name: 'high', distance: 40, curveSegments: 6, detail: 0.9 },
                            { name: 'medium', distance: 60, curveSegments: 4, detail: 0.7 },
                            { name: 'low', distance: 80, curveSegments: 2, detail: 0.5 },
                            { name: 'minimal', distance: Infinity, curveSegments: 1, detail: 0.3 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 3.0,
                        updateFrequency: 60
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 500
                    },
                    motionBlur: {
                        enabled: true,
                        strength: 1.0,
                        samples: 12,
                        characterTrails: {
                            enabled: true,
                            maxTrailLength: 10,
                            opacityFalloff: 0.6,
                            scaleFalloff: 0.8
                        }
                    },
                    qualityAdjustment: {
                        enabled: false, // Manual control for ultra preset
                        targetFPS: 60,
                        aggressiveMode: false
                    }
                }
            },

            'benchmark': {
                name: 'Benchmark Mode',
                description: 'Stress test with maximum features enabled',
                targetFPS: 120,
                icon: '🔥',
                settings: {
                    rendering: {
                        pixelRatio: 2.0,
                        antialias: true,
                        shadowMap: true,
                        logarithmicDepthBuffer: true
                    },
                    postProcessing: {
                        enabled: true,
                        bloom: true,
                        depthOfField: true,
                        fxaa: true
                    },
                    matrixRain: {
                        density: 400,
                        spawnRate: 30,
                        maxActiveCharacters: 600,
                        poolSize: 800
                    },
                    lod: {
                        enabled: true,
                        aggressiveness: 0.3,
                        levels: [
                            { name: 'ultra', distance: 25, curveSegments: 12, detail: 1.0 },
                            { name: 'ultra', distance: 50, curveSegments: 8, detail: 1.0 },
                            { name: 'high', distance: 75, curveSegments: 6, detail: 0.9 },
                            { name: 'medium', distance: 100, curveSegments: 4, detail: 0.7 },
                            { name: 'low', distance: Infinity, curveSegments: 2, detail: 0.5 }
                        ]
                    },
                    frustumCulling: {
                        enabled: true,
                        margin: 4.0,
                        updateFrequency: 120
                    },
                    instancedRendering: {
                        enabled: true,
                        maxInstancesPerBatch: 1000
                    },
                    motionBlur: {
                        enabled: true,
                        strength: 1.0,
                        samples: 16,
                        characterTrails: {
                            enabled: true,
                            maxTrailLength: 15,
                            opacityFalloff: 0.5,
                            scaleFalloff: 0.7
                        }
                    },
                    qualityAdjustment: {
                        enabled: false,
                        targetFPS: 120,
                        aggressiveMode: false
                    }
                }
            }
        };

        // Hardware detection for automatic preset selection
        this.hardwareProfiles = {
            'integrated': ['Intel', 'UHD', 'Iris', 'Vega'],
            'entry-level': ['GTX 1050', 'GTX 1650', 'RX 550', 'RX 5500'],
            'mid-range': ['GTX 1060', 'GTX 1660', 'RTX 2060', 'RX 580', 'RX 6600'],
            'high-end': ['RTX 3070', 'RTX 4060', 'RX 6700', 'RX 7700'],
            'enthusiast': ['RTX 3080', 'RTX 4070', 'RTX 4080', 'RTX 4090', 'RX 6900', 'RX 7900']
        };

        // Current state
        this.currentPreset = 'medium';
        this.customSettings = null;
        this.autoDetectedPreset = null;
        
        // Performance monitoring for preset validation
        this.presetPerformance = new Map(); // preset name -> performance data
        this.performanceHistory = [];
        
        console.log('PerformancePresets initialized with', Object.keys(this.presets).length, 'presets');
        this.detectRecommendedPreset();
    }

    // Detect hardware and recommend appropriate preset
    detectRecommendedPreset() {
        try {
            const canvas = document.createElement('canvas');
            const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
            
            if (gl) {
                const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
                if (debugInfo) {
                    const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_GL);
                    const vendor = gl.getParameter(debugInfo.UNMASKED_VENDOR_GL);
                    
                    console.log('Detected GPU:', renderer, 'from', vendor);
                    
                    // Analyze hardware capability
                    const gpuInfo = `${vendor} ${renderer}`.toLowerCase();
                    let recommendedPreset = 'medium'; // Default fallback
                    
                    if (this.matchesHardwareProfile(gpuInfo, 'integrated')) {
                        recommendedPreset = 'low';
                    } else if (this.matchesHardwareProfile(gpuInfo, 'entry-level')) {
                        recommendedPreset = 'medium';
                    } else if (this.matchesHardwareProfile(gpuInfo, 'mid-range')) {
                        recommendedPreset = 'high';
                    } else if (this.matchesHardwareProfile(gpuInfo, 'high-end') || 
                             this.matchesHardwareProfile(gpuInfo, 'enthusiast')) {
                        recommendedPreset = 'ultra';
                    }
                    
                    // Consider memory constraints
                    if (navigator.deviceMemory) {
                        if (navigator.deviceMemory < 4) {
                            recommendedPreset = this.getLowerPreset(recommendedPreset);
                        } else if (navigator.deviceMemory >= 16) {
                            recommendedPreset = this.getHigherPreset(recommendedPreset);
                        }
                    }
                    
                    this.autoDetectedPreset = recommendedPreset;
                    console.log(`Recommended preset based on hardware: ${recommendedPreset}`);
                    
                    return recommendedPreset;
                }
            }
        } catch (error) {
            console.warn('Hardware detection failed:', error);
        }
        
        this.autoDetectedPreset = 'medium';
        return 'medium';
    }

    // Check if GPU info matches hardware profile
    matchesHardwareProfile(gpuInfo, profileName) {
        const keywords = this.hardwareProfiles[profileName];
        return keywords.some(keyword => gpuInfo.includes(keyword.toLowerCase()));
    }

    // Get preset with lower performance requirements
    getLowerPreset(currentPreset) {
        const order = ['potato', 'low', 'medium', 'high', 'ultra', 'benchmark'];
        const currentIndex = order.indexOf(currentPreset);
        return currentIndex > 0 ? order[currentIndex - 1] : currentPreset;
    }

    // Get preset with higher performance requirements
    getHigherPreset(currentPreset) {
        const order = ['potato', 'low', 'medium', 'high', 'ultra', 'benchmark'];
        const currentIndex = order.indexOf(currentPreset);
        return currentIndex < order.length - 1 ? order[currentIndex + 1] : currentPreset;
    }

    // Apply preset to systems
    applyPreset(presetName, systems) {
        const preset = this.presets[presetName];
        if (!preset) {
            console.warn(`Unknown preset: ${presetName}`);
            return false;
        }

        try {
            console.log(`Applying preset: ${preset.name} (${preset.description})`);
            const settings = preset.settings;

            // Apply renderer settings
            if (systems.renderer && settings.rendering) {
                const r = settings.rendering;
                systems.renderer.setPixelRatio(Math.min(r.pixelRatio, window.devicePixelRatio || 1));
                
                // Note: antialias and shadowMap require renderer recreation
                if (systems.sceneManager && systems.sceneManager.updateRendererSettings) {
                    systems.sceneManager.updateRendererSettings({
                        antialias: r.antialias,
                        shadowMap: r.shadowMap,
                        logarithmicDepthBuffer: r.logarithmicDepthBuffer
                    });
                }
            }

            // Apply post-processing settings
            if ((systems.postProcessingManager || systems.sceneManager) && settings.postProcessing) {
                const pp = settings.postProcessing;
                const ppManager = systems.postProcessingManager || systems.sceneManager;
                
                if (ppManager.setEnabled) ppManager.setEnabled(pp.enabled);
                if (ppManager.setBloomEnabled) ppManager.setBloomEnabled(pp.bloom);
                if (ppManager.setDepthOfFieldEnabled) ppManager.setDepthOfFieldEnabled(pp.depthOfField);
                if (ppManager.setFXAAEnabled) ppManager.setFXAAEnabled(pp.fxaa);
            }

            // Apply Matrix rain system settings
            if (systems.matrixRainSystem && settings.matrixRain) {
                const rain = settings.matrixRain;
                systems.matrixRainSystem.updateConfig({
                    targetDensity: rain.density,
                    spawnRate: rain.spawnRate,
                    maxActiveCharacters: rain.maxActiveCharacters,
                    poolSize: rain.poolSize
                });
            }

            // Apply LOD system settings
            if (systems.lodManager && settings.lod) {
                const lod = settings.lod;
                systems.lodManager.updateConfig({
                    enabled: lod.enabled,
                    levels: lod.levels,
                    aggressiveness: lod.aggressiveness
                });
            }

            // Apply frustum culling settings
            if (systems.frustumCuller && settings.frustumCulling) {
                const fc = settings.frustumCulling;
                systems.frustumCuller.updateConfig({
                    enabled: fc.enabled,
                    margin: fc.margin,
                    updateFrequency: fc.updateFrequency
                });
            }

            // Apply instanced rendering settings
            if (systems.instancedRenderer && settings.instancedRendering) {
                const ir = settings.instancedRendering;
                systems.instancedRenderer.setEnabled(ir.enabled);
                systems.instancedRenderer.updateConfig({
                    maxInstancesPerBatch: ir.maxInstancesPerBatch
                });
            }

            // Apply motion blur settings
            if (systems.motionBlurManager && settings.motionBlur) {
                const mb = settings.motionBlur;
                systems.motionBlurManager.setEnabled(mb.enabled);
                if (mb.strength) systems.motionBlurManager.setStrength(mb.strength);
                if (mb.samples) systems.motionBlurManager.updateConfig({ samples: mb.samples });
                if (mb.characterTrails) {
                    systems.motionBlurManager.updateTrailConfig(mb.characterTrails);
                }
            }

            // Apply quality adjustment settings
            if (systems.qualityManager && settings.qualityAdjustment) {
                const qa = settings.qualityAdjustment;
                systems.qualityManager.setEnabled(qa.enabled);
                systems.qualityManager.setTargetFPS(qa.targetFPS);
                systems.qualityManager.updateConfig({
                    aggressiveMode: qa.aggressiveMode
                });
            }

            this.currentPreset = presetName;
            this.customSettings = null; // Clear custom settings when applying preset
            
            console.log(`Successfully applied ${preset.name} preset`);
            return true;

        } catch (error) {
            console.error(`Failed to apply preset ${presetName}:`, error);
            return false;
        }
    }

    // Get current preset information
    getCurrentPreset() {
        return {
            name: this.currentPreset,
            preset: this.presets[this.currentPreset],
            isCustom: this.customSettings !== null,
            autoDetected: this.autoDetectedPreset
        };
    }

    // Get all available presets
    getAvailablePresets() {
        return Object.keys(this.presets).map(key => ({
            key,
            name: this.presets[key].name,
            description: this.presets[key].description,
            icon: this.presets[key].icon,
            targetFPS: this.presets[key].targetFPS
        }));
    }

    // Get preset settings
    getPresetSettings(presetName) {
        const preset = this.presets[presetName];
        return preset ? { ...preset.settings } : null;
    }

    // Create custom preset from current settings
    createCustomPreset(name, description, currentSystems) {
        try {
            const customPreset = {
                name: name,
                description: description || 'Custom user-defined preset',
                targetFPS: 60,
                icon: '⚙️',
                settings: this.extractCurrentSettings(currentSystems)
            };

            this.presets[`custom_${Date.now()}`] = customPreset;
            console.log(`Created custom preset: ${name}`);
            return true;
        } catch (error) {
            console.error('Failed to create custom preset:', error);
            return false;
        }
    }

    // Extract current system settings
    extractCurrentSettings(systems) {
        const settings = {};

        try {
            // Extract renderer settings
            if (systems.renderer) {
                settings.rendering = {
                    pixelRatio: systems.renderer.getPixelRatio(),
                    antialias: true, // Default assumption
                    shadowMap: systems.renderer.shadowMap.enabled,
                    logarithmicDepthBuffer: false // Default assumption
                };
            }

            // Extract other system settings (simplified)
            if (systems.matrixRainSystem) {
                const rainStats = systems.matrixRainSystem.getSystemStats();
                settings.matrixRain = {
                    density: rainStats.system.configuredTargetDensity || 120,
                    spawnRate: rainStats.system.configuredSpawnRate || 10,
                    maxActiveCharacters: 200,
                    poolSize: 250
                };
            }

            // Add other system extractions as needed...

            return settings;
        } catch (error) {
            console.warn('Failed to extract some system settings:', error);
            return settings;
        }
    }

    // Record performance data for current preset
    recordPerformance(fps, frameTime, memoryUsage = 0) {
        if (!this.currentPreset) return;

        const performanceData = {
            fps,
            frameTime,
            memoryUsage,
            timestamp: Date.now()
        };

        if (!this.presetPerformance.has(this.currentPreset)) {
            this.presetPerformance.set(this.currentPreset, []);
        }

        const presetHistory = this.presetPerformance.get(this.currentPreset);
        presetHistory.push(performanceData);

        // Keep only recent history (last 100 samples)
        if (presetHistory.length > 100) {
            presetHistory.shift();
        }

        // Update global performance history
        this.performanceHistory.push({
            preset: this.currentPreset,
            ...performanceData
        });

        if (this.performanceHistory.length > 1000) {
            this.performanceHistory.shift();
        }
    }

    // Get performance analysis for presets
    getPerformanceAnalysis() {
        const analysis = {};

        for (const [preset, history] of this.presetPerformance) {
            if (history.length === 0) continue;

            const fps = history.map(h => h.fps);
            const frameTime = history.map(h => h.frameTime);

            analysis[preset] = {
                samples: history.length,
                averageFPS: fps.reduce((a, b) => a + b, 0) / fps.length,
                minFPS: Math.min(...fps),
                maxFPS: Math.max(...fps),
                averageFrameTime: frameTime.reduce((a, b) => a + b, 0) / frameTime.length,
                stability: Math.max(...fps) - Math.min(...fps),
                targetFPS: this.presets[preset]?.targetFPS || 60
            };
        }

        return analysis;
    }

    // Get recommended preset based on performance history
    getRecommendedPreset() {
        const analysis = this.getPerformanceAnalysis();
        const currentPresetData = analysis[this.currentPreset];

        if (!currentPresetData) {
            return this.autoDetectedPreset || 'medium';
        }

        const targetFPS = this.presets[this.currentPreset].targetFPS;
        const performanceRatio = currentPresetData.averageFPS / targetFPS;

        // If performance is consistently good, suggest higher preset
        if (performanceRatio > 1.2 && currentPresetData.minFPS > targetFPS * 0.9) {
            const higherPreset = this.getHigherPreset(this.currentPreset);
            if (higherPreset !== this.currentPreset) {
                return {
                    preset: higherPreset,
                    reason: `Current preset running at ${Math.round(performanceRatio * 100)}% of target, can handle higher quality`
                };
            }
        }

        // If performance is poor, suggest lower preset
        if (performanceRatio < 0.8 || currentPresetData.minFPS < targetFPS * 0.6) {
            const lowerPreset = this.getLowerPreset(this.currentPreset);
            if (lowerPreset !== this.currentPreset) {
                return {
                    preset: lowerPreset,
                    reason: `Current preset running at ${Math.round(performanceRatio * 100)}% of target, consider lower quality`
                };
            }
        }

        return {
            preset: this.currentPreset,
            reason: 'Current preset performs well for your hardware'
        };
    }

    // Benchmark all presets
    async benchmarkPresets(systems, duration = 3000) {
        console.log('Starting preset benchmark...');
        const results = {};
        const originalPreset = this.currentPreset;

        for (const presetName of ['potato', 'low', 'medium', 'high', 'ultra']) {
            console.log(`Benchmarking ${presetName}...`);
            
            this.applyPreset(presetName, systems);
            await this.sleep(500); // Allow systems to settle

            const startTime = Date.now();
            const fpsHistory = [];

            while (Date.now() - startTime < duration) {
                await this.sleep(100);
                // FPS would be recorded externally through recordPerformance
                // This is a simplified benchmark
            }

            const analysis = this.getPerformanceAnalysis()[presetName];
            if (analysis) {
                results[presetName] = analysis;
            }
        }

        // Restore original preset
        this.applyPreset(originalPreset, systems);

        console.log('Benchmark complete:', results);
        return results;
    }

    // Utility: Sleep function
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Get debug information
    getDebugInfo() {
        return {
            currentPreset: this.currentPreset,
            availablePresets: Object.keys(this.presets),
            autoDetectedPreset: this.autoDetectedPreset,
            hasCustomSettings: this.customSettings !== null,
            performanceHistory: this.performanceHistory.slice(-10), // Last 10 samples
            performanceAnalysis: this.getPerformanceAnalysis()
        };
    }

    // Clean up resources
    dispose() {
        this.presetPerformance.clear();
        this.performanceHistory.length = 0;
        console.log('PerformancePresets disposed');
    }
}