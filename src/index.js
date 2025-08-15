import { SceneManager } from './sceneManager.js';
import { CharacterSystem } from './characterSystem.js';
import { MaterialManager } from './materialManager.js';
import { MatrixRainSystem } from './matrixRainSystem.js';
import { StreamManager } from './streamManager.js';
import { ConfigurationPanel } from './configurationPanel.js';
import { InputManager } from './inputManager.js';
import { LODManager } from './lodManager.js';
import { FrustumCuller } from './frustumCuller.js';
import { InstancedRenderer } from './instancedRenderer.js';
import { QualityManager } from './qualityManager.js';
import { MotionBlurManager } from './motionBlurManager.js';
import { PerformancePresets } from './performancePresets.js';
import { ErrorHandler } from './errorHandler.js';
import { PerformanceMonitor } from './performanceMonitor.js';
import { GTX1060Optimizer } from './gtx1060Optimizer.js';
import * as THREE from 'three';

class MatrixField {
    constructor() {
        this.sceneManager = null;
        this.characterSystem = null;
        this.materialManager = null;
        this.matrixRainSystem = null;
        this.streamManager = null;
        this.configurationPanel = null;
        this.inputManager = null;
        this.lodManager = null;
        this.frustumCuller = null;
        this.instancedRenderer = null;
        this.qualityManager = null;
        this.motionBlurManager = null;
        this.performancePresets = null;
        this.errorHandler = null;
        this.performanceMonitor = null;
        this.gtx1060Optimizer = null;
        this.testCube = null;
        
        // Animation configuration that can be controlled by the panel
        this.animationConfig = {
            rotationSpeed: 1.0,
            movementSpeed: 1.0,
            characterRotation: true
        };
    }

    async init() {
        try {
            // Initialize error handler first for comprehensive error coverage
            this.errorHandler = new ErrorHandler();
            this.setupErrorRecovery();
            
            this.sceneManager = new SceneManager();
            const sceneSuccess = await this.sceneManager.initialize();
            
            if (!sceneSuccess) {
                throw new Error('Failed to initialize scene manager');
            }

            // Initialize character system
            this.characterSystem = new CharacterSystem();
            const charSuccess = await this.characterSystem.initialize({
                autoPreload: true,
                defaultCharacterSet: 'matrix'
            });

            if (!charSuccess) {
                console.warn('Character system failed to initialize, using fallback');
            }

            // Initialize material manager
            this.materialManager = new MaterialManager();

            // Initialize Matrix rain system
            this.matrixRainSystem = new MatrixRainSystem(this.characterSystem, this.materialManager, {
                spawnRate: 10,
                targetDensity: 120,
                poolSize: 250
            });
            
            const rainSuccess = await this.matrixRainSystem.initialize();
            if (!rainSuccess) {
                console.warn('Matrix rain system failed to initialize');
            }

            // Initialize StreamManager for new stream-based system
            this.streamManager = new StreamManager(this.characterSystem, this.materialManager, {
                maxStreams: 25,
                charactersPerStream: { min: 8, max: 12 }
            });
            
            const streamSuccess = await this.streamManager.initialize();
            if (!streamSuccess) {
                console.warn('StreamManager failed to initialize');
            }

            this.createTestContent();
            this.setupPerformanceMonitoring();
            
            this.sceneManager.start();
            
            // Start the Matrix rain effect
            if (this.matrixRainSystem && rainSuccess) {
                this.matrixRainSystem.start();
                console.log('Matrix rain effect started');
            }
            
            // Initialize configuration panel
            this.configurationPanel = new ConfigurationPanel(this);
            console.log('Configuration panel initialized');
            
            // Initialize input manager for mouse parallax and keyboard controls
            this.inputManager = new InputManager(this.sceneManager.getCamera(), this.sceneManager);
            console.log('Input manager initialized');
            
            // Initialize performance optimization systems
            this.lodManager = new LODManager(this.sceneManager.getCamera());
            console.log('LOD Manager initialized');
            
            this.frustumCuller = new FrustumCuller(this.sceneManager.getCamera());
            console.log('Frustum Culler initialized');
            
            // Connect frustum culler to StreamManager for stream-level culling
            if (this.streamManager) {
                this.streamManager.setFrustumCuller(this.frustumCuller);
                this.streamManager.setLODManager(this.lodManager);
                // Connect InputManager for mouse parallax integration (Task 7 integration)
                this.streamManager.setInputManager(this.inputManager);
            }
            
            // Configure frustum culling for testing - make it more aggressive to see the effect
            this.frustumCuller.updateConfig({
                enabled: true,
                margin: 1.0, // Smaller margin for more aggressive culling
                updateFrequency: 5, // Update more frequently for testing
                sphereCulling: true
            });
            
            this.instancedRenderer = new InstancedRenderer(500); // Max 500 instances
            console.log('Instanced Renderer initialized');
            
            // Initialize automatic quality adjustment system
            this.qualityManager = new QualityManager();
            const qualityInitSuccess = this.qualityManager.initialize({
                renderer: this.sceneManager.getRenderer(),
                sceneManager: this.sceneManager,
                matrixRainSystem: this.matrixRainSystem,
                lodManager: this.lodManager,
                frustumCuller: this.frustumCuller,
                instancedRenderer: this.instancedRenderer,
                postProcessingManager: this.sceneManager.getPostProcessingManager()
            });
            
            if (qualityInitSuccess) {
                console.log('Quality Manager initialized');
            } else {
                console.warn('Quality Manager failed to initialize');
            }
            
            // Initialize motion blur and trail effects
            this.motionBlurManager = new MotionBlurManager(
                this.sceneManager.getRenderer(),
                this.sceneManager.getScene(),
                this.sceneManager.getCamera()
            );
            console.log('Motion Blur Manager initialized');
            
            // Initialize performance presets system
            this.performancePresets = new PerformancePresets();
            
            // Apply recommended preset based on hardware detection
            const recommendedPreset = this.performancePresets.detectRecommendedPreset();
            console.log(`Applying recommended preset: ${recommendedPreset}`);
            
            const success = this.performancePresets.applyPreset(recommendedPreset, {
                renderer: this.sceneManager.getRenderer(),
                sceneManager: this.sceneManager,
                matrixRainSystem: this.matrixRainSystem,
                lodManager: this.lodManager,
                frustumCuller: this.frustumCuller,
                instancedRenderer: this.instancedRenderer,
                qualityManager: this.qualityManager,
                motionBlurManager: this.motionBlurManager,
                postProcessingManager: this.sceneManager.getPostProcessingManager()
            });
            
            if (success) {
                console.log('Performance preset applied successfully');
            } else {
                console.warn('Failed to apply recommended preset, using defaults');
            }
            
            // Initialize Performance Monitor (Task 6.4)
            this.performanceMonitor = new PerformanceMonitor({
                targetFPS: 60,
                minAcceptableFPS: 45,
                criticalFPS: 30,
                maxStreams: 40,      // Task 6.4 requirement
                maxCharacters: 400,  // Task 6.4 requirement
                enableWarnings: true
            });
            
            // Connect all systems to performance monitor
            this.performanceMonitor.setRenderer(this.sceneManager.getRenderer());
            this.performanceMonitor.setStreamManager(this.streamManager);
            this.performanceMonitor.setQualityManager(this.qualityManager);
            this.performanceMonitor.setLODManager(this.lodManager);
            this.performanceMonitor.setSceneManager(this.sceneManager);
            
            // Start performance monitoring
            this.performanceMonitor.start();
            console.log('Performance Monitor initialized and started');
            
            // Initialize GTX 1060 Optimizer (Task 6.5)
            this.gtx1060Optimizer = new GTX1060Optimizer({
                performanceMonitor: this.performanceMonitor,
                streamManager: this.streamManager,
                lodManager: this.lodManager,
                frustumCuller: this.frustumCuller,
                sceneManager: this.sceneManager,
                qualityManager: this.qualityManager,
                instancedRenderer: this.instancedRenderer,
                motionBlurManager: this.motionBlurManager
            });
            
            // Apply GTX 1060 optimizations automatically
            const gtx1060Success = this.gtx1060Optimizer.applyGTX1060Configuration();
            if (gtx1060Success) {
                console.log('GTX 1060 optimizations applied successfully');
            } else {
                console.warn('GTX 1060 optimizations failed to apply');
            }
            
            // Make this instance globally available for error recovery
            window.matrixField = this;
            
            console.log('Matrix Field initialized successfully');
            const perfInfo = this.sceneManager.getPerformanceInfo();
            console.log('Performance info:', perfInfo);
            
            if (perfInfo && perfInfo.postProcessing) {
                console.log('Post-processing stats:', perfInfo.postProcessing);
            }
            
            if (this.characterSystem) {
                console.log('Character system stats:', this.characterSystem.getSystemStats());
            }
            
            if (this.materialManager) {
                console.log('Material manager stats:', this.materialManager.getStats());
            }
            
            if (this.matrixRainSystem) {
                console.log('Matrix rain system stats:', this.matrixRainSystem.getSystemStats());
            }
            
            // Expose post-processing controls globally for debugging
            if (typeof window !== 'undefined') {
                window.matrixField = this;
                window.postProcessing = {
                    setEnabled: (enabled) => this.sceneManager.setPostProcessingEnabled(enabled),
                    setBloom: (enabled) => this.sceneManager.setBloomEnabled(enabled),
                    setDepthOfField: (enabled) => this.sceneManager.setDepthOfFieldEnabled(enabled),
                    setQuality: (level) => this.sceneManager.setPostProcessingQuality(level),
                    getStats: () => this.sceneManager.getPostProcessingManager()?.getStats(),
                    getConfig: () => this.sceneManager.getPostProcessingConfig()
                };
                
                // Expose frustum culling controls for testing and debugging
                window.frustumCulling = {
                    setEnabled: (enabled) => this.frustumCuller?.setEnabled(enabled),
                    setMargin: (margin) => this.frustumCuller?.setMargin(margin),
                    getStats: () => this.frustumCuller?.getStats(),
                    getDebugInfo: () => this.frustumCuller?.getDebugInfo(),
                    setDebugMode: (enabled) => this.frustumCuller?.setDebugMode(enabled),
                    getStreamStats: () => this.streamManager?.getStats().frustumCulling
                };
                
                // Expose LOD system controls for testing and debugging
                window.lodSystem = {
                    setEnabled: (enabled) => this.lodManager?.setEnabled(enabled),
                    getStats: () => this.lodManager?.getStats(),
                    getLODDistribution: () => this.lodManager?.getLODDistribution(),
                    getStreamLODStats: () => this.streamManager?.getStats().lod,
                    updateConfig: (config) => this.lodManager?.updateConfig(config),
                    clearCaches: () => this.lodManager?.clearCaches()
                };
                
                // Expose Performance Monitor controls for testing and debugging (Task 6.4)
                window.performanceMonitor = {
                    getStats: () => this.performanceMonitor?.getStats(),
                    getSummary: () => this.performanceMonitor?.getPerformanceSummary(),
                    setDebugDisplay: (enabled) => this.performanceMonitor?.setDebugDisplay(enabled),
                    reset: () => this.performanceMonitor?.reset(),
                    checkLimits: () => ({
                        streams: this.streamManager?.getStats().streamCount,
                        maxStreams: this.performanceMonitor?.config.maxStreams,
                        characters: this.streamManager?.getStats().totalCharacters,
                        maxCharacters: this.performanceMonitor?.config.maxCharacters
                    }),
                    enforceEmergency: () => this.performanceMonitor?.enterEmergencyMode(),
                    triggerAdjustment: () => this.performanceMonitor?.triggerPerformanceAdjustment('manual_test')
                };
                
                // Expose GTX 1060 Optimizer controls for testing and debugging (Task 6.5)
                window.gtx1060Optimizer = {
                    getStats: () => this.gtx1060Optimizer?.getStats(),
                    getSummary: () => this.gtx1060Optimizer?.getPerformanceSummary(),
                    applyConfiguration: () => this.gtx1060Optimizer?.applyGTX1060Configuration(),
                    reset: () => this.gtx1060Optimizer?.reset(),
                    checkPerformance: () => this.gtx1060Optimizer?.checkPerformance(),
                    checkMemory: () => this.gtx1060Optimizer?.checkMemoryPressure(),
                    getHardwareProfile: () => this.gtx1060Optimizer?.hardwareProfile,
                    forceAdaptiveQuality: (level) => this.gtx1060Optimizer?.applyAdaptiveQuality(level || 'poor'),
                    restoreQuality: () => this.gtx1060Optimizer?.restoreQuality()
                };
                
                // Expose Mouse Parallax controls for testing and debugging (Task 7 integration)
                window.mouseParallax = {
                    getParallaxAngles: () => this.inputManager?.getParallaxAngles(),
                    getOffsetMultipliers: () => this.inputManager?.getStreamOffsetMultipliers(),
                    getCameraMatrix: () => this.inputManager?.getCameraMatrixInfo(),
                    getMousePosition: () => this.inputManager?.getMousePosition(),
                    setCameraSensitivity: (sensitivity) => this.inputManager?.setMouseSensitivity(sensitivity),
                    resetCamera: () => this.inputManager?.resetCamera(),
                    setEnabled: (enabled) => this.inputManager?.setMouseEnabled(enabled),
                    getConfig: () => this.inputManager?.getConfig()
                };
                
                console.log('Post-processing controls available at window.postProcessing');
                console.log('Frustum culling controls available at window.frustumCulling');
                console.log('LOD system controls available at window.lodSystem');
                console.log('Performance Monitor controls available at window.performanceMonitor');
                console.log('GTX 1060 Optimizer controls available at window.gtx1060Optimizer');
                console.log('Mouse Parallax controls available at window.mouseParallax');
            }
            
        } catch (error) {
            console.error('Failed to initialize Matrix Field:', error);
            if (this.errorHandler) {
                this.errorHandler.handleError('Matrix Field Initialization', error);
            }
        }
    }
    
    // Setup error recovery mechanisms for all systems
    setupErrorRecovery() {
        // WebGL context recovery
        this.errorHandler.registerRecovery('webgl_error', (errorInfo) => {
            try {
                console.log('Attempting WebGL recovery...');
                // Try to recreate the scene manager
                if (this.sceneManager) {
                    this.sceneManager.dispose();
                }
                this.sceneManager = new SceneManager();
                return this.sceneManager.initialize();
            } catch (error) {
                console.error('WebGL recovery failed:', error);
                return false;
            }
        });
        
        // Character system recovery
        this.errorHandler.registerRecovery('character_system_error', (errorInfo) => {
            try {
                console.log('Attempting character system recovery...');
                if (this.characterSystem) {
                    this.characterSystem.dispose();
                }
                this.characterSystem = new CharacterSystem();
                return this.characterSystem.initialize({ autoPreload: false }); // Skip preload for faster recovery
            } catch (error) {
                console.error('Character system recovery failed:', error);
                return false;
            }
        });
        
        // Matrix rain system recovery
        this.errorHandler.registerRecovery('matrix_rain_error', (errorInfo) => {
            try {
                console.log('Attempting matrix rain system recovery...');
                if (this.matrixRainSystem) {
                    this.matrixRainSystem.dispose();
                }
                this.matrixRainSystem = new MatrixRainSystem(this.characterSystem, this.materialManager, {
                    spawnRate: 5, // Reduced for stability
                    targetDensity: 60,
                    poolSize: 100
                });
                return this.matrixRainSystem.initialize();
            } catch (error) {
                console.error('Matrix rain recovery failed:', error);
                return false;
            }
        });
        
        // Quality manager recovery
        this.errorHandler.registerRecovery('performance_error', (errorInfo) => {
            try {
                console.log('Attempting performance recovery...');
                if (this.qualityManager) {
                    this.qualityManager.setQualityLevel('minimal'); // Emergency safe mode
                    return true;
                }
                return false;
            } catch (error) {
                console.error('Performance recovery failed:', error);
                return false;
            }
        });
        
        // Listen for emergency fallback events
        window.addEventListener('emergency-fallback', (event) => {
            this.handleEmergencyFallback(event.detail);
        });
        
        // Listen for WebGL context events
        window.addEventListener('webgl-context-lost', () => {
            this.handleWebGLContextLost();
        });
        
        window.addEventListener('webgl-context-restored', () => {
            this.handleWebGLContextRestored();
        });
    }
    
    // Handle emergency fallback
    handleEmergencyFallback(healthInfo) {
        try {
            console.log('Entering emergency fallback mode');
            
            // Stop all non-essential systems
            if (this.matrixRainSystem) {
                this.matrixRainSystem.stop();
            }
            
            // Disable expensive features
            if (this.motionBlurManager) {
                this.motionBlurManager.setEnabled(false);
            }
            
            if (this.sceneManager) {
                this.sceneManager.setPostProcessingEnabled(false);
            }
            
            // Set minimum quality
            if (this.qualityManager) {
                this.qualityManager.setQualityLevel('minimal');
            }
            
            // Apply emergency preset
            if (this.performancePresets) {
                this.performancePresets.applyPreset('potato', {
                    renderer: this.sceneManager?.getRenderer(),
                    sceneManager: this.sceneManager,
                    matrixRainSystem: this.matrixRainSystem,
                    lodManager: this.lodManager,
                    frustumCuller: this.frustumCuller,
                    instancedRenderer: this.instancedRenderer,
                    qualityManager: this.qualityManager,
                    motionBlurManager: this.motionBlurManager
                });
            }
            
            console.log('Emergency fallback mode activated');
        } catch (error) {
            console.error('Emergency fallback failed:', error);
        }
    }
    
    // Handle WebGL context loss
    handleWebGLContextLost() {
        try {
            console.warn('WebGL context lost - pausing systems');
            
            // Pause all animation and rendering
            if (this.sceneManager) {
                this.sceneManager.pause();
            }
            
            // Stop rain system
            if (this.matrixRainSystem) {
                this.matrixRainSystem.pause();
            }
        } catch (error) {
            console.error('WebGL context loss handling failed:', error);
        }
    }
    
    // Handle WebGL context restoration
    handleWebGLContextRestored() {
        try {
            console.log('WebGL context restored - reinitializing systems');
            
            // Restart scene manager
            if (this.sceneManager) {
                this.sceneManager.resume();
            }
            
            // Restart rain system
            if (this.matrixRainSystem) {
                this.matrixRainSystem.resume();
            }
        } catch (error) {
            console.error('WebGL context restoration failed:', error);
            if (this.errorHandler) {
                this.errorHandler.handleError('WebGL Context Restoration', error);
            }
        }
    }

    createTestContent() {
        const scene = this.sceneManager.getScene();
        
        // Keep the test cube
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0x00ff00,
            wireframe: true 
        });
        
        this.testCube = new THREE.Mesh(geometry, material);
        this.testCube.position.set(0, 0, 0);
        scene.add(this.testCube);

        // Test characters disabled - will be replaced by StreamManager system
        this.createTestStreams(scene);

        this.sceneManager.addUpdateCallback((deltaTime) => {
            try {
                // Update Performance Monitor FPS tracking (Task 6.4)
                if (this.performanceMonitor) {
                    this.performanceMonitor.updateFPS();
                }
                
                // Update GTX 1060 Optimizer (Task 6.5)
                if (this.gtx1060Optimizer) {
                    this.gtx1060Optimizer.update();
                }
                
                // Update input manager for smooth camera interpolation
                if (this.inputManager) {
                    this.inputManager.update();
                }
                
                // Apply configurable rotation speed to test cube
                if (this.testCube) {
                    const rotationSpeed = this.animationConfig.rotationSpeed * 0.01;
                    this.testCube.rotation.x += rotationSpeed;
                    this.testCube.rotation.y += rotationSpeed;
                }
                
                // Update Matrix rain system
                if (this.matrixRainSystem) {
                    try {
                        this.matrixRainSystem.update(deltaTime, scene);
                    } catch (error) {
                        if (this.errorHandler) {
                            this.errorHandler.handleError('Matrix Rain Update', error);
                        }
                    }
                }
                
                // Update StreamManager system
                if (this.streamManager) {
                    try {
                        this.streamManager.update(deltaTime, scene);
                    } catch (error) {
                        if (this.errorHandler) {
                            this.errorHandler.handleError('StreamManager Update', error);
                        }
                    }
                }
                
                // Update performance optimization systems
                if (this.matrixRainSystem && this.lodManager) {
                    try {
                        const activeCharacters = this.matrixRainSystem.getActiveCharacters();
                        if (activeCharacters.length > 0) {
                            // Update LOD system
                            if (this.lodManager) {
                                this.lodManager.updateLOD(activeCharacters, (char, config) => {
                                    return this.characterSystem.getCharacterGeometry(char, config);
                                });
                            }
                            
                            // Perform frustum culling
                            if (this.frustumCuller) {
                                const cullingResult = this.frustumCuller.cullObjects(activeCharacters);
                                // Culling is automatically applied to mesh.visible property
                            }
                            
                            // Update instanced renderer
                            if (this.instancedRenderer) {
                                this.instancedRenderer.update(deltaTime);
                            }
                        }
                    } catch (error) {
                        if (this.errorHandler) {
                            this.errorHandler.handleError('Performance System Update', error);
                        }
                    }
                }
                
                // Update automatic quality adjustment
                if (this.qualityManager) {
                    try {
                        this.qualityManager.update(deltaTime);
                    } catch (error) {
                        if (this.errorHandler) {
                            this.errorHandler.handleError('Quality Manager Update', error);
                        }
                    }
                }
                
                // Update motion blur and trails
                if (this.motionBlurManager && this.matrixRainSystem) {
                    try {
                        const activeCharacters = this.matrixRainSystem.getActiveCharacters();
                        this.motionBlurManager.update(deltaTime, activeCharacters);
                    } catch (error) {
                        if (this.errorHandler) {
                            this.errorHandler.handleError('Motion Blur Update', error);
                        }
                    }
                }
                
                // Test character rotation disabled - will be handled by StreamManager
            } catch (error) {
                // Critical update loop error
                if (this.errorHandler) {
                    this.errorHandler.handleError('Update Loop Critical', error);
                } else {
                    console.error('Critical update loop error:', error);
                }
            }
        });
        
        console.log('Test content created');
    }

    // createTestCharacters method removed - replaced by StreamManager system
    
    createTestStreams(scene) {
        if (!this.streamManager || !this.streamManager.isInitialized) {
            console.log('StreamManager not ready, skipping stream test');
            return;
        }
        
        try {
            // Create a few test streams to verify the system works
            for (let i = 0; i < 3; i++) {
                const stream = this.streamManager.createStream();
                if (stream) {
                    this.streamManager.addStreamToScene(stream, scene);
                    console.log(`Created test stream ${stream.id} with ${stream.characters.length} characters`);
                }
            }
            
            console.log(`StreamManager test: ${this.streamManager.getActiveStreams().length} active streams`);
        } catch (error) {
            console.error('Failed to create test streams:', error);
        }
    }

    setupPerformanceMonitoring() {
        setInterval(() => {
            const info = this.sceneManager.getPerformanceInfo();
            if (info) {
                let perfLog = `FPS: ${info.fps}, Frame: ${info.frameCount}, WebGL2: ${info.webgl2}`;
                
                if (info.postProcessing) {
                    const pp = info.postProcessing;
                    perfLog += `, Post-Processing: ${pp.enabled ? 'ON' : 'OFF'}`;
                    if (pp.enabled) {
                        perfLog += ` (Quality: ${pp.qualityLevel}, Render: ${pp.renderTime.toFixed(2)}ms)`;
                        perfLog += ` [Bloom: ${pp.bloomEnabled ? 'ON' : 'OFF'}, DoF: ${pp.depthOfFieldEnabled ? 'ON' : 'OFF'}]`;
                    }
                }
                
                console.log(perfLog);
                
                // Record performance data for preset system
                if (this.performancePresets && info.fps) {
                    this.performancePresets.recordPerformance(
                        info.fps,
                        1000 / info.fps, // Frame time in ms
                        0 // Memory usage placeholder
                    );
                }
            }
            
            // Log Matrix rain system stats periodically
            if (this.matrixRainSystem) {
                const rainStats = this.matrixRainSystem.getSystemStats();
                console.log(`Matrix Rain - Active: ${rainStats.system.currentActiveCharacters}, Health: ${this.matrixRainSystem.getSystemHealth()}`);
            }
            
            // Log StreamManager stats periodically
            if (this.streamManager) {
                const streamStats = this.streamManager.getStats();
                console.log(`StreamManager - Active: ${streamStats.pool.activeStreams}/${streamStats.pool.maxActiveStreams}, Pool: ${streamStats.pool.inactiveStreams}/${streamStats.pool.maxPoolSize}, Efficiency: ${streamStats.pool.poolEfficiency}%, Characters: ${streamStats.totalCharacters}, Alpha: ${streamStats.alpha.minAlpha.toFixed(2)}-${streamStats.alpha.maxAlpha.toFixed(2)} (avg: ${streamStats.alpha.avgAlpha.toFixed(2)}), Frustum: ${streamStats.frustumCulling.visibleStreams}/${streamStats.streamCount} visible (${streamStats.frustumCulling.cullingRatio}% culled), LOD: Full ${streamStats.lod.distribution.full}/Med ${streamStats.lod.distribution.medium}/Low ${streamStats.lod.distribution.low} (${streamStats.lod.performanceGain} gain)`);
            }
            
            // Log quality management stats
            if (this.qualityManager) {
                const qualityInfo = this.qualityManager.getPerformanceInfo();
                console.log(`Quality - Level: ${qualityInfo.quality.current}, FPS: ${qualityInfo.fps.average.toFixed(1)}, Rating: ${qualityInfo.quality.rating}`);
            }
            
            // Log motion blur stats
            if (this.motionBlurManager) {
                const motionStats = this.motionBlurManager.getStats();
                console.log(`Motion Blur - Trails: ${motionStats.activeTrails}, Segments: ${motionStats.trailSegments}, Tracked: ${motionStats.trackedObjects}`);
            }
            
            // Log Performance Monitor stats (Task 6.4)
            if (this.performanceMonitor) {
                const perfSummary = this.performanceMonitor.getPerformanceSummary();
                console.log(`Performance Monitor - ${perfSummary.fps}, Performance: ${perfSummary.performance}, ${perfSummary.limits}, Warnings: ${perfSummary.warnings}, Adjustments: ${perfSummary.adjustments}`);
            }
            
            // Log GTX 1060 Optimizer stats (Task 6.5)
            if (this.gtx1060Optimizer) {
                const gtxSummary = this.gtx1060Optimizer.getPerformanceSummary();
                console.log(`GTX 1060 Optimizer - Profile: ${gtxSummary.profile}, ${gtxSummary.fps}, Memory: ${gtxSummary.memory}, Performance: ${gtxSummary.performance}, Pressure: ${gtxSummary.memoryPressure}, Adaptations: ${gtxSummary.adaptations}`);
            }
        }, 5000);
    }

    dispose() {
        if (this.motionBlurManager) {
            this.motionBlurManager.dispose();
        }
        
        if (this.performancePresets) {
            this.performancePresets.dispose();
        }
        
        if (this.errorHandler) {
            this.errorHandler.dispose();
        }
        
        if (this.performanceMonitor) {
            this.performanceMonitor.dispose();
        }
        
        if (this.gtx1060Optimizer) {
            this.gtx1060Optimizer.dispose();
        }
        
        if (this.qualityManager) {
            this.qualityManager.dispose();
        }
        
        if (this.instancedRenderer) {
            this.instancedRenderer.dispose();
        }
        
        if (this.frustumCuller) {
            this.frustumCuller.dispose();
        }
        
        if (this.lodManager) {
            this.lodManager.dispose();
        }
        
        if (this.inputManager) {
            this.inputManager.dispose();
        }
        
        if (this.configurationPanel) {
            this.configurationPanel.dispose();
        }
        
        if (this.matrixRainSystem) {
            this.matrixRainSystem.dispose();
        }
        
        if (this.materialManager) {
            this.materialManager.dispose();
        }
        
        if (this.characterSystem) {
            this.characterSystem.dispose();
        }
        
        if (this.sceneManager) {
            this.sceneManager.dispose();
        }
    }
}

const matrixField = new MatrixField();
matrixField.init();

window.addEventListener('beforeunload', () => {
    matrixField.dispose();
});