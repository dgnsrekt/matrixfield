import { SceneManager } from './sceneManager.js';
import { CharacterSystem } from './characterSystem.js';
import { MaterialManager } from './materialManager.js';
import { MatrixRainSystem } from './matrixRainSystem.js';
import { ConfigurationPanel } from './configurationPanel.js';
import { InputManager } from './inputManager.js';
import { LODManager } from './lodManager.js';
import { FrustumCuller } from './frustumCuller.js';
import { InstancedRenderer } from './instancedRenderer.js';
import { QualityManager } from './qualityManager.js';
import { MotionBlurManager } from './motionBlurManager.js';
import { PerformancePresets } from './performancePresets.js';
import { ErrorHandler } from './errorHandler.js';
import * as THREE from 'three';

class MatrixField {
    constructor() {
        this.sceneManager = null;
        this.characterSystem = null;
        this.materialManager = null;
        this.matrixRainSystem = null;
        this.configurationPanel = null;
        this.inputManager = null;
        this.lodManager = null;
        this.frustumCuller = null;
        this.instancedRenderer = null;
        this.qualityManager = null;
        this.motionBlurManager = null;
        this.performancePresets = null;
        this.errorHandler = null;
        this.testCube = null;
        this.testCharacters = [];
        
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
                console.log('Post-processing controls available at window.postProcessing');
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

        // Add some test characters if character system is available
        this.createTestCharacters(scene);

        this.sceneManager.addUpdateCallback((deltaTime) => {
            try {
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
                
                // Rotate test characters with configurable speed
                if (this.animationConfig.characterRotation && this.testCharacters) {
                    try {
                        this.testCharacters.forEach((charData, index) => {
                            if (charData.mesh) {
                                const charRotationSpeed = this.animationConfig.rotationSpeed * (0.02 + index * 0.001);
                                charData.mesh.rotation.y += charRotationSpeed;
                            }
                        });
                    } catch (error) {
                        // Character rotation errors are non-critical
                        console.warn('Test character rotation error:', error);
                    }
                }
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

    createTestCharacters(scene) {
        if (!this.characterSystem || !this.characterSystem.isReady()) {
            console.log('Character system not ready, skipping character test');
            return;
        }

        try {
            // Create a few test characters in a circle with different materials
            const testChars = [
                { char: 'A', variant: 'foreground' },
                { char: 'ア', variant: 'highlight' },
                { char: '1', variant: 'rain' },
                { char: '@', variant: 'wireframe' }
            ];
            const radius = 5;
            
            testChars.forEach((charData, index) => {
                const geometry = this.characterSystem.getCharacterGeometry(charData.char);
                
                if (geometry) {
                    // Use the new material system
                    const characterMaterial = this.materialManager.getMaterial(charData.variant);
                    const threeMaterial = characterMaterial.getMaterial();
                    
                    const mesh = new THREE.Mesh(geometry, threeMaterial);
                    
                    const angle = (index / testChars.length) * Math.PI * 2;
                    mesh.position.set(
                        Math.cos(angle) * radius,
                        Math.sin(angle) * radius,
                        -5
                    );
                    
                    scene.add(mesh);
                    this.testCharacters.push({ mesh, material: characterMaterial });
                    
                    console.log(`Added test character: ${charData.char} (${charData.variant})`);
                }
            });
            
            console.log(`Created ${this.testCharacters.length} test characters`);
        } catch (error) {
            console.error('Failed to create test characters:', error);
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