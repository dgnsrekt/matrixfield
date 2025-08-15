import * as THREE from 'three';

/**
 * StreamManager handles dynamic creation and management of character streams
 * for the Matrix Rain Starfield effect. Each stream contains multiple characters
 * arranged vertically and moves through 3D space with physics-based motion.
 */
export class StreamManager {
    constructor(characterSystem, materialManager, options = {}) {
        this.characterSystem = characterSystem;
        this.materialManager = materialManager;
        this.frustumCuller = null; // Will be set via setFrustumCuller method
        this.lodManager = null;     // Will be set via setLODManager method
        this.inputManager = null;   // Will be set via setInputManager method for parallax integration
        
        // Configuration
        this.config = {
            // Stream settings
            maxStreams: 40,
            targetStreams: 15, // Target number of active streams to maintain
            charactersPerStream: { min: 8, max: 12 },
            characterSpacing: 2.5, // Vertical spacing between characters
            
            // Spawn settings
            spawnArea: {
                xMin: -25,
                xMax: 25,
                yMin: -20,
                yMax: 20,
                zSpawn: -100 // Far z-plane for spawning
            },
            
            // Movement settings - exponential acceleration physics
            acceleration: {
                baseVelocity: 0.1, // Starting velocity at z=-100 (world units/second)
                maxVelocity: 15,   // Target velocity near camera (world units/second)
                exponentBase: 2,   // Base for exponential curve
                scaleFactor: 20,   // Scaling factor for z-position in formula (optimized for smoothness)
                x: 0.0, // No horizontal drift
                y: 0.0  // No vertical drift
            },
            
            // Lifecycle settings
            despawnZ: 10, // Remove streams when they pass camera
            
            // Character selection weights for authentic Matrix effect
            characterWeights: {
                katakana: 0.60,      // 60% Katakana characters (authentic Matrix look)
                alphanumeric: 0.30,   // 30% alphanumeric characters
                symbols: 0.10         // 10% symbols
            },
            
            // Character cycling system for dynamic effects
            characterCycling: {
                enabled: true,
                minInterval: 500,     // Minimum 0.5 seconds between cycles
                maxInterval: 1500,    // Maximum 1.5 seconds between cycles
                cycleChance: 0.1      // 10% chance per update to cycle a character
            },
            
            ...options
        };
        
        // Active streams collection
        this.streams = new Map();
        this.nextStreamId = 1;
        this.scene = null; // Scene reference for auto-spawning
        
        // Stream object pool for performance optimization
        this.streamPool = {
            active: new Map(),           // Currently active streams
            inactive: [],                // Available stream objects for reuse
            maxPoolSize: 50,             // Maximum pool size for streams
            maxActiveStreams: 40,        // Performance limit on active streams
            totalCreated: 0,             // Statistics tracking
            reuseCount: 0,               // Number of successful reuses
        };
        
        // Performance tracking
        this.totalCharacters = 0;
        this.isInitialized = false;
        this.lastSortFrame = 0;
        this.sortingEnabled = true;
    }
    
    /**
     * Initialize the StreamManager
     */
    async initialize() {
        try {
            if (!this.characterSystem || !this.characterSystem.isReady()) {
                console.warn('Character system not ready for StreamManager');
                return false;
            }
            
            this.isInitialized = true;
            console.log('StreamManager initialized');
            return true;
        } catch (error) {
            console.error('StreamManager initialization failed:', error);
            return false;
        }
    }
    
    /**
     * Create or reuse a stream from the object pool
     * Uses object pooling to prevent garbage collection during continuous spawning
     */
    createStream() {
        if (!this.isInitialized) {
            console.warn('StreamManager not initialized');
            return null;
        }
        
        // Check performance limits
        if (this.streamPool.active.size >= this.streamPool.maxActiveStreams) {
            return null; // At performance capacity
        }
        
        // Try to reuse an inactive stream from pool
        let stream = this.getPooledStream();
        
        if (!stream) {
            // Create new stream if none available in pool
            stream = this.createNewStream();
        } else {
            // Reset pooled stream for reuse
            this.resetPooledStream(stream);
            this.streamPool.reuseCount++;
        }
        
        if (stream) {
            // Add to active collections
            this.streams.set(stream.id, stream);
            this.streamPool.active.set(stream.id, stream);
        }
        
        return stream;
    }
    
    /**
     * Create a completely new stream object (fallback when pool is empty)
     */
    createNewStream() {
        const streamId = this.nextStreamId++;
        
        // Random spawn position
        const spawnX = this.getRandomInRange(
            this.config.spawnArea.xMin, 
            this.config.spawnArea.xMax
        );
        const spawnY = this.getRandomInRange(
            this.config.spawnArea.yMin, 
            this.config.spawnArea.yMax
        );
        
        // Random character count for this stream
        const characterCount = Math.floor(this.getRandomInRange(
            this.config.charactersPerStream.min,
            this.config.charactersPerStream.max + 1
        ));
        
        // Create stream data structure
        const stream = {
            id: streamId,
            position: {
                x: spawnX,
                y: spawnY,
                z: this.config.spawnArea.zSpawn
            },
            velocity: {
                x: this.config.acceleration.x,
                y: this.config.acceleration.y,
                z: this.config.acceleration.baseVelocity // Start with base velocity, will be calculated dynamically
            },
            characters: [],
            meshes: [], // THREE.js mesh objects
            isActive: true,
            createdAt: Date.now()
        };
        
        // Create character data for this stream
        for (let i = 0; i < characterCount; i++) {
            const characterData = {
                index: i,
                position: {
                    x: spawnX,
                    y: spawnY + (i * this.config.characterSpacing),
                    z: this.config.spawnArea.zSpawn
                },
                character: this.getRandomMatrixCharacter(),
                mesh: null, // Will be created when added to scene
                // Character cycling timing
                lastCycleTime: Date.now(),
                nextCycleTime: Date.now() + this.getRandomCycleInterval()
            };
            
            stream.characters.push(characterData);
        }
        
        this.totalCharacters += characterCount;
        this.streamPool.totalCreated++;
        
        console.log(`Created new stream ${streamId} with ${characterCount} characters at (${spawnX.toFixed(1)}, ${spawnY.toFixed(1)}, ${this.config.spawnArea.zSpawn})`);
        
        return stream;
    }
    
    /**
     * Get a stream from the inactive pool for reuse
     */
    getPooledStream() {
        if (this.streamPool.inactive.length === 0) {
            return null;
        }
        
        return this.streamPool.inactive.pop();
    }
    
    /**
     * Reset a pooled stream for reuse with new parameters
     */
    resetPooledStream(stream) {
        // Generate new spawn position
        const spawnX = this.getRandomInRange(
            this.config.spawnArea.xMin, 
            this.config.spawnArea.xMax
        );
        const spawnY = this.getRandomInRange(
            this.config.spawnArea.yMin, 
            this.config.spawnArea.yMax
        );
        
        // Reset stream properties
        stream.position.x = spawnX;
        stream.position.y = spawnY;
        stream.position.z = this.config.spawnArea.zSpawn;
        
        stream.velocity.x = this.config.acceleration.x;
        stream.velocity.y = this.config.acceleration.y;
        stream.velocity.z = this.config.acceleration.baseVelocity;
        
        stream.isActive = true;
        stream.createdAt = Date.now();
        
        // Reset character positions and cycling timers but keep the character data structures
        stream.characters.forEach((char, index) => {
            char.position.x = spawnX;
            char.position.y = spawnY + (index * this.config.characterSpacing);
            char.position.z = this.config.spawnArea.zSpawn;
            
            // Reset character cycling timers
            char.lastCycleTime = Date.now();
            char.nextCycleTime = Date.now() + this.getRandomCycleInterval();
            
            // Character mesh will be updated in the rendering loop
            // Don't recreate meshes here to avoid allocation overhead
        });
        
        console.log(`Reused pooled stream ${stream.id} at (${spawnX.toFixed(1)}, ${spawnY.toFixed(1)}, ${this.config.spawnArea.zSpawn})`);
    }
    
    /**
     * Remove a stream and clean up its resources
     */
    destroyStream(streamId) {
        const stream = this.streams.get(streamId);
        if (!stream) return false;
        
        // Remove from active collections
        this.streams.delete(streamId);
        this.streamPool.active.delete(streamId);
        
        // Hide meshes from scene but don't dispose (for reuse)
        stream.meshes.forEach(mesh => {
            if (mesh.parent) {
                mesh.parent.remove(mesh);
            }
            // Keep meshes and materials for reuse in pool
        });
        
        // Deactivate stream and add to pool for reuse (if pool not full)
        stream.isActive = false;
        
        if (this.streamPool.inactive.length < this.streamPool.maxPoolSize) {
            // Add to inactive pool for reuse
            this.streamPool.inactive.push(stream);
            console.log(`Pooled stream ${streamId} for reuse (pool size: ${this.streamPool.inactive.length})`);
        } else {
            // Pool is full, actually dispose of stream
            this.actuallyDestroyStream(stream);
            console.log(`Destroyed stream ${streamId} (pool full)`);
        }
        
        return true;
    }
    
    /**
     * Actually destroy a stream when pool is full or cleanup is needed
     */
    actuallyDestroyStream(stream) {
        // Remove meshes from scene and dispose resources
        stream.meshes.forEach(mesh => {
            if (mesh.parent) {
                mesh.parent.remove(mesh);
            }
            // Dispose geometry and materials
            if (mesh.geometry) mesh.geometry.dispose();
            if (mesh.material) {
                if (Array.isArray(mesh.material)) {
                    mesh.material.forEach(mat => mat.dispose());
                } else {
                    mesh.material.dispose();
                }
            }
        });
        
        this.totalCharacters -= stream.characters.length;
    }
    
    /**
     * Set the frustum culler for stream-level culling optimization
     */
    setFrustumCuller(frustumCuller) {
        this.frustumCuller = frustumCuller;
        console.log('StreamManager: Frustum culler set for stream-level culling');
    }
    
    /**
     * Set the LOD manager for level-of-detail optimization
     */
    setLODManager(lodManager) {
        this.lodManager = lodManager;
        console.log('StreamManager: LOD manager set for detail optimization');
    }
    
    /**
     * Set the input manager for mouse parallax integration (Task 7 integration)
     */
    setInputManager(inputManager) {
        this.inputManager = inputManager;
        console.log('StreamManager: Input manager set for mouse parallax integration');
    }
    
    /**
     * Calculate parallax position offsets for stream positions (Task 7 integration)
     * Returns x/y offsets based on mouse parallax angles with maximum 10% displacement
     */
    calculateParallaxOffsets(baseX, baseY, zPosition) {
        if (!this.inputManager) {
            return { x: 0, y: 0 }; // No parallax if input manager not available
        }
        
        const offsetMultipliers = this.inputManager.getStreamOffsetMultipliers();
        
        // Calculate viewport-relative offsets
        // Use a scale factor based on the typical spawn area for appropriate offset magnitude
        const viewportScale = Math.max(
            Math.abs(this.config.spawnArea.xMax - this.config.spawnArea.xMin),
            Math.abs(this.config.spawnArea.yMax - this.config.spawnArea.yMin)
        );
        
        // Apply distance-based scaling: closer streams get more parallax effect
        // This creates proper depth perception where near objects move more than far objects
        const distanceFactor = Math.max(0.1, Math.min(1.0, (zPosition + 100) / 110)); // 0.1 to 1.0 from z=-100 to z=10
        
        const offsetX = offsetMultipliers.x * viewportScale * distanceFactor;
        const offsetY = offsetMultipliers.y * viewportScale * distanceFactor;
        
        return { 
            x: offsetX, 
            y: offsetY,
            distanceFactor: distanceFactor,
            debug: {
                multiplierX: offsetMultipliers.x,
                multiplierY: offsetMultipliers.y,
                viewportScale: viewportScale,
                maxOffset: offsetMultipliers.maxOffset
            }
        };
    }
    
    /**
     * Calculate bounding box for a stream based on its character positions
     */
    calculateStreamBounds(stream) {
        if (!stream || !stream.characters || stream.characters.length === 0) {
            return null;
        }
        
        // Find min/max positions across all characters in the stream
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
        
        for (const char of stream.characters) {
            const pos = char.position;
            minX = Math.min(minX, pos.x);
            minY = Math.min(minY, pos.y);
            minZ = Math.min(minZ, pos.z);
            maxX = Math.max(maxX, pos.x);
            maxY = Math.max(maxY, pos.y);
            maxZ = Math.max(maxZ, pos.z);
        }
        
        // Add margin for character size and movement
        const margin = 2.0;
        return {
            min: { x: minX - margin, y: minY - margin, z: minZ - margin },
            max: { x: maxX + margin, y: maxY + margin, z: maxZ + margin },
            center: {
                x: (minX + maxX) / 2,
                y: (minY + maxY) / 2,
                z: (minZ + maxZ) / 2
            }
        };
    }
    
    /**
     * Perform frustum culling on streams to skip off-screen streams entirely
     */
    cullStreams() {
        if (!this.frustumCuller || !this.frustumCuller.config.enabled) {
            // Ensure all streams are visible when culling disabled
            for (const stream of this.streams.values()) {
                stream.isVisibleInFrustum = true;
                // Make sure all character meshes are visible
                for (const char of stream.characters) {
                    if (char.mesh) {
                        char.mesh.visible = true;
                    }
                }
            }
            return { visible: this.streams.size, culled: 0 };
        }
        
        let visibleStreams = 0;
        let culledStreams = 0;
        
        for (const stream of this.streams.values()) {
            // Calculate stream bounds
            const bounds = this.calculateStreamBounds(stream);
            if (!bounds) {
                stream.isVisibleInFrustum = true;
                visibleStreams++;
                continue;
            }
            
            // Check if stream center point is in frustum (simple check)
            const centerPoint = new THREE.Vector3(bounds.center.x, bounds.center.y, bounds.center.z);
            const isVisible = this.frustumCuller.isPointInFrustum(centerPoint, 5.0); // 5.0 margin for streams
            
            stream.isVisibleInFrustum = isVisible;
            
            if (isVisible) {
                visibleStreams++;
                // Make sure all character meshes in visible streams are visible
                for (const char of stream.characters) {
                    if (char.mesh) {
                        char.mesh.visible = true;
                    }
                }
            } else {
                culledStreams++;
                // Hide all character meshes in culled streams
                for (const char of stream.characters) {
                    if (char.mesh) {
                        char.mesh.visible = false;
                    }
                }
            }
        }
        
        return { visible: visibleStreams, culled: culledStreams };
    }
    
    /**
     * Update all active streams (position, lifecycle management)
     */
    update(deltaTime, scene) {
        if (!this.isInitialized) return;
        
        // Store scene reference for auto-spawning
        if (scene && !this.scene) {
            this.scene = scene;
        }
        
        // Perform frustum culling first to skip off-screen streams
        const cullingResult = this.cullStreams();
        
        // Debug logging for frustum culling (only log when streams are culled)
        if (cullingResult.culled > 0 && this.frameCounter % 180 === 0) { // Log every 3 seconds
            console.log(`Frustum Culling: ${cullingResult.visible} visible, ${cullingResult.culled} culled streams`);
        }
        this.frameCounter = (this.frameCounter || 0) + 1;
        
        const streamsToDestroy = [];
        
        for (const [streamId, stream] of this.streams) {
            if (!stream.isActive) continue;
            
            // Skip updating off-screen streams (culled by frustum culling)
            if (stream.isVisibleInFrustum === false) {
                // Still check for despawn condition even for culled streams
                if (stream.position.z > this.config.despawnZ) {
                    streamsToDestroy.push(streamId);
                }
                continue;
            }
            
            // Calculate dynamic velocity based on current z-position for exponential acceleration
            const currentVelocity = this.calculateVelocity(stream.position.z);
            
            // Update stream position using dynamic velocity
            stream.position.z += currentVelocity * deltaTime;
            stream.position.x += stream.velocity.x * deltaTime; // Horizontal drift remains constant
            stream.position.y += stream.velocity.y * deltaTime; // Vertical drift remains constant
            
            // Store current velocity for debugging/monitoring
            stream.velocity.z = currentVelocity;
            
            // Update character positions, scaling, and meshes
            stream.characters.forEach((char, index) => {
                // Calculate base positions
                const baseX = stream.position.x;
                const baseY = stream.position.y + (index * this.config.characterSpacing);
                const baseZ = stream.position.z;
                
                // Apply parallax offsets for mouse-based "looking around" effect (Task 7 integration)
                const parallaxOffsets = this.calculateParallaxOffsets(baseX, baseY, baseZ);
                
                // Apply parallax offsets to character positions
                char.position.x = baseX + parallaxOffsets.x;
                char.position.y = baseY + parallaxOffsets.y;
                char.position.z = baseZ; // Z-position remains unchanged for core motion
                
                // Calculate character scale based on z-position for perspective effect
                const characterScale = this.calculateCharacterScale(char.position.z);
                
                // Calculate character alpha based on z-position for depth fade effect
                const characterAlpha = this.calculateAlpha(char.position.z);
                
                // Calculate glow intensity based on z-position for near characters
                const glowIntensity = this.calculateGlowIntensity(char.position.z);
                
                // Calculate color transition based on z-position for depth-based color effects
                const colorTransition = this.calculateColorTransition(char.position.z);
                
                // Calculate LOD level based on z-position for distance-based detail optimization
                const lodLevel = this.calculateLODLevel(char.position.z);
                const finalScale = characterScale * lodLevel.scaleFactor;
                char.lodLevel = lodLevel;
                
                // Handle character cycling for dynamic Matrix rain effect
                this.updateCharacterCycling(char);
                
                // Update mesh position, scale, alpha, glow, and color if it exists
                if (char.mesh) {
                    char.mesh.position.set(char.position.x, char.position.y, char.position.z);
                    char.mesh.scale.setScalar(finalScale);
                    
                    // Apply alpha transparency, color transitions, and glow to material
                    if (char.mesh.material) {
                        char.mesh.material.opacity = characterAlpha;
                        char.mesh.material.transparent = true;
                        
                        // Apply smooth color transition based on distance
                        char.mesh.material.color = char.mesh.material.color || new THREE.Color();
                        char.mesh.material.color.setHex(colorTransition.color);
                        
                        // Apply LOD-based material adjustments for performance optimization
                        if (lodLevel.name === 'low') {
                            // Reduce material complexity for distant characters (z < -120)
                            char.mesh.material.emissiveIntensity = Math.min(
                                char.mesh.material.emissiveIntensity || 0, 
                                0.1 * lodLevel.detailLevel
                            );
                        } else {
                            // Apply subtle glow effect for near and medium characters
                            if (glowIntensity > 0) {
                                // Set emissive color for glow (using transition color for consistency)
                                char.mesh.material.emissive = char.mesh.material.emissive || new THREE.Color();
                                char.mesh.material.emissive.setHex(colorTransition.color);
                                char.mesh.material.emissiveIntensity = glowIntensity * 0.3 * lodLevel.detailLevel; // LOD-adjusted glow
                            } else {
                                // Remove glow for distant characters
                                if (char.mesh.material.emissiveIntensity) {
                                    char.mesh.material.emissiveIntensity = 0;
                                }
                            }
                        }
                    }
                }
                
                // Store scale, alpha, glow, color, and LOD for debugging/monitoring
                char.scale = finalScale;
                char.alpha = characterAlpha;
                char.glow = glowIntensity;
                char.colorIntensity = colorTransition.intensity;
                char.lodName = lodLevel.name;
                char.lodDetail = lodLevel.detailLevel;
            });
            
            // Check for despawn condition
            if (stream.position.z > this.config.despawnZ) {
                streamsToDestroy.push(streamId);
            }
        }
        
        // Clean up streams that have passed the camera
        streamsToDestroy.forEach(streamId => {
            this.destroyStream(streamId);
        });
        
        // Maintain stream density by spawning new streams
        this.maintainStreamDensity();
        
        // Apply depth sorting for correct transparency rendering (optimized frequency)
        this.applyDepthSorting();
    }
    
    /**
     * Add stream meshes to the scene
     */
    addStreamToScene(stream, scene) {
        if (!stream || !scene) return false;
        
        stream.characters.forEach(charData => {
            try {
                const geometry = this.characterSystem.getCharacterGeometry(charData.character);
                if (!geometry) return;
                
                // Use default material and create individual instance for alpha blending
                const material = this.materialManager.getMaterial('rain');
                const baseMaterial = material.getMaterial();
                
                // Clone material for individual alpha control
                const threeMaterial = baseMaterial.clone();
                
                const mesh = new THREE.Mesh(geometry, threeMaterial);
                mesh.position.set(charData.position.x, charData.position.y, charData.position.z);
                
                // Apply initial scaling and LOD based on z-position
                const initialScale = this.calculateCharacterScale(charData.position.z);
                const lodLevel = this.calculateLODLevel(charData.position.z);
                
                // Apply LOD-based scaling
                const finalScale = initialScale * lodLevel.scaleFactor;
                mesh.scale.setScalar(finalScale);
                charData.scale = finalScale;
                charData.lodLevel = lodLevel;
                
                // Apply initial alpha based on z-position and enable transparency
                const initialAlpha = this.calculateAlpha(charData.position.z);
                mesh.material.opacity = initialAlpha;
                mesh.material.transparent = true;
                charData.alpha = initialAlpha;
                
                // Apply initial glow based on z-position
                const initialGlow = this.calculateGlowIntensity(charData.position.z);
                
                // Apply initial color transition based on z-position
                const initialColor = this.calculateColorTransition(charData.position.z);
                mesh.material.color = new THREE.Color(initialColor.color);
                
                if (initialGlow > 0) {
                    mesh.material.emissive = new THREE.Color(initialColor.color); // Use transition color for glow
                    mesh.material.emissiveIntensity = initialGlow * 0.3; // Subtle glow
                }
                charData.glow = initialGlow;
                charData.colorIntensity = initialColor.intensity;
                
                scene.add(mesh);
                charData.mesh = mesh;
                stream.meshes.push(mesh);
                
            } catch (error) {
                console.error('Failed to create character mesh:', error);
            }
        });
        
        return true;
    }
    
    /**
     * Get random Matrix character (placeholder - will be enhanced later)
     */
    getRandomMatrixCharacter() {
        // Use validated weighted character selection with fallback to hardcoded characters
        if (this.characterSystem && this.characterSystem.characterSetManager) {
            try {
                return this.getWeightedMatrixCharacter();
            } catch (error) {
                // If weighted selection fails, fall back to hardcoded characters
                console.warn('Weighted character selection failed, using fallback:', error);
            }
        }
        
        // Fallback to hardcoded characters that are known to work
        const chars = ['ア', 'カ', 'サ', 'タ', 'ナ', 'ハ', 'マ', 'ヤ', 'ラ', 'ワ', 
                      'A', 'B', 'C', 'D', 'E', 'F', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        return chars[Math.floor(Math.random() * chars.length)];
    }
    
    /**
     * Get random cycle interval within configured range
     */
    getRandomCycleInterval() {
        const { minInterval, maxInterval } = this.config.characterCycling;
        return minInterval + Math.random() * (maxInterval - minInterval);
    }
    
    /**
     * Update character cycling for dynamic Matrix rain effect
     */
    updateCharacterCycling(character) {
        if (!this.config.characterCycling.enabled) return;
        
        const currentTime = Date.now();
        
        // Check if it's time to cycle this character
        if (currentTime >= character.nextCycleTime) {
            // Get a new character using the same weighted selection
            const newCharacter = this.getRandomMatrixCharacter();
            
            // Only update if we got a different character (avoid redundant updates)
            if (newCharacter !== character.character) {
                character.character = newCharacter;
                
                // Mark that this character needs its mesh updated
                // The normal rendering process will handle creating/updating the mesh
                character.needsMeshUpdate = true;
            }
            
            // Set the next cycle time with randomized interval
            character.lastCycleTime = currentTime;
            character.nextCycleTime = currentTime + this.getRandomCycleInterval();
        }
    }
    
    /**
     * Get weighted Matrix character with distribution: 60% Katakana, 30% alphanumeric, 10% symbols
     */
    getWeightedMatrixCharacter() {
        const characterSetManager = this.characterSystem.characterSetManager;
        const random = Math.random();
        
        // Character type weights configuration
        const weights = this.config.characterWeights || {
            katakana: 0.60,      // 60% Katakana characters
            alphanumeric: 0.30,   // 30% alphanumeric characters  
            symbols: 0.10         // 10% symbols
        };
        
        // Try to get character from weighted selection with fallbacks
        let character = null;
        
        if (random < weights.katakana) {
            // 60% chance: Katakana characters
            character = this.tryGetCharacterFromSet(characterSetManager, 'katakana');
        } else if (random < weights.katakana + weights.alphanumeric) {
            // 30% chance: Alphanumeric characters  
            character = this.tryGetCharacterFromSet(characterSetManager, 'alphanumeric');
        } else {
            // 10% chance: Symbols
            character = this.tryGetCharacterFromSet(characterSetManager, 'symbols');
        }
        
        // If primary selection failed, try fallback sets in order
        if (!character) {
            character = this.tryGetCharacterFromSet(characterSetManager, 'katakana') ||
                       this.tryGetCharacterFromSet(characterSetManager, 'alphanumeric') ||
                       this.tryGetCharacterFromSet(characterSetManager, 'symbols') ||
                       'ア'; // Final fallback
        }
        
        return character;
    }
    
    /**
     * Try to get a character from a character set, handling empty sets gracefully
     * @param {CharacterSetManager} characterSetManager - The character set manager
     * @param {string} setName - Name of the character set
     * @returns {string|null} - Character or null if set is empty/invalid
     */
    tryGetCharacterFromSet(characterSetManager, setName) {
        try {
            const characters = characterSetManager.getCharacterSet(setName);
            if (characters && characters.length > 0) {
                return characterSetManager.getRandomCharacter(setName);
            }
        } catch (error) {
            console.warn(`Failed to get character from set "${setName}":`, error);
        }
        return null;
    }
    
    /**
     * Calculate character scale based on z-position for perspective effect
     * Maps z-position from -100 to 10 to scale from 0.1x to 2.0x
     * At z=-100: scale = 0.1x (tiny dots)
     * At z=-45:  scale = 1.0x (normal size) 
     * At z=10:   scale = 2.0x (large and prominent)
     */
    calculateCharacterScale(zPosition, baseSize = 1.0) {
        // Clamp z-position to expected range for safety
        const clampedZ = Math.max(-100, Math.min(10, zPosition));
        
        // Linear interpolation from 0.1 to 2.0 over range -100 to 10
        // Formula: 0.1 + ((z + 100) / 110) * (2.0 - 0.1)
        const normalizedPosition = (clampedZ + 100) / 110; // 0 to 1
        const scaleMultiplier = 0.1 + normalizedPosition * 1.9; // 0.1 to 2.0
        
        // Apply character scaling multiplier from configuration if available
        const characterScalingMultiplier = this.config.characterScaling?.multiplier || 1.0;
        const finalScale = baseSize * scaleMultiplier * characterScalingMultiplier;
        
        return Math.max(0.05, finalScale); // Minimum scale to prevent invisible characters
    }
    
    /**
     * Calculate exponential velocity based on z-position for starfield acceleration effect
     * Maps z-position from -100 to 10 to velocity from 0.1 to 15+ units/second
     * Formula: velocity = baseVelocity * Math.pow(2, (zPosition + 100) / 40)
     * At z=-100: velocity = 0.1 units/second (slow start)
     * At z=-60:  velocity = ~1.0 units/second (moderate speed)
     * At z=-20:  velocity = ~4.0 units/second (getting faster) 
     * At z=10:   velocity = 15+ units/second (warp speed)
     */
    calculateVelocity(zPosition) {
        // Clamp z-position to expected range for safety
        const clampedZ = Math.max(-100, Math.min(10, zPosition));
        
        // Exponential acceleration formula
        // velocity = baseVelocity * Math.pow(exponentBase, (zPosition + 100) / scaleFactor)
        const velocity = this.config.acceleration.baseVelocity * Math.pow(
            this.config.acceleration.exponentBase,
            (clampedZ + 100) / this.config.acceleration.scaleFactor
        );
        
        // Cap velocity at maximum to prevent extreme speeds
        return Math.min(velocity, this.config.acceleration.maxVelocity);
    }
    
    /**
     * Calculate Level of Detail based on z-position for performance optimization
     * Maps z-position to LOD levels as specified in task requirements:
     * Full detail: z > -80 (near streams)
     * Medium detail: z -80 to -120 (middle distance streams) 
     * Low detail: z < -120 (far streams)
     */
    calculateLODLevel(zPosition) {
        // Clamp z-position to expected range
        const clampedZ = Math.max(-200, Math.min(10, zPosition));
        
        let lodLevel;
        
        if (clampedZ > -80) {
            // Full detail for near streams (z > -80)
            lodLevel = {
                name: 'full',
                scaleFactor: 1.0,
                detailLevel: 1.0,
                renderComplexity: 1.0,
                vertexReduction: 0.0
            };
        } else if (clampedZ >= -120) {
            // Medium detail for middle distance streams (z -80 to -120)
            const t = (clampedZ + 120) / 40; // 0 to 1 from -120 to -80
            lodLevel = {
                name: 'medium',
                scaleFactor: 0.7 + t * 0.3, // 0.7 to 1.0
                detailLevel: 0.6 + t * 0.4,  // 0.6 to 1.0
                renderComplexity: 0.5 + t * 0.5, // 0.5 to 1.0
                vertexReduction: 0.3 - t * 0.3   // 0.3 to 0.0
            };
        } else {
            // Low detail for far streams (z < -120)
            const fadeT = Math.max(0, Math.min(1, (clampedZ + 200) / 80)); // Fade from -200 to -120
            lodLevel = {
                name: 'low',
                scaleFactor: 0.4 + fadeT * 0.3, // 0.4 to 0.7
                detailLevel: 0.2 + fadeT * 0.4,  // 0.2 to 0.6
                renderComplexity: 0.1 + fadeT * 0.4, // 0.1 to 0.5
                vertexReduction: 0.8 - fadeT * 0.5   // 0.8 to 0.3
            };
        }
        
        return lodLevel;
    }
    
    /**
     * Calculate alpha transparency based on z-position for depth fade effect
     * Maps z-position from -100 to -40 to alpha from 0.0 to 1.0
     * Formula: alpha = Math.min(1.0, (zPosition + 100) / 60)
     * At z=-100: alpha = 0.0 (invisible, far distance)
     * At z=-40:  alpha = 1.0 (fully visible, middle distance)
     * At z=10:   alpha = 1.0 (remains fully visible near camera)
     */
    calculateAlpha(zPosition) {
        // Clamp z-position to expected range for safety
        const clampedZ = Math.max(-100, Math.min(10, zPosition));
        
        // Distance-based alpha calculation
        // alpha = Math.min(1.0, (zPosition + 100) / 60)
        const alpha = Math.min(1.0, (clampedZ + 100) / 60);
        
        // Ensure minimum visibility for debugging (can be removed later)
        return Math.max(0.0, alpha);
    }
    
    /**
     * Calculate glow intensity based on z-position for near characters
     * Maps z-position from -20 to 10 to glow intensity from 0.0 to 1.0
     * Characters further than z=-20 have no glow, closer characters get increasing glow
     * At z=-20: glow = 0.0 (no glow)
     * At z=0:   glow = 0.67 (moderate glow)
     * At z=10:  glow = 1.0 (full glow near camera)
     */
    calculateGlowIntensity(zPosition) {
        // Only apply glow to characters close to camera (z > -20)
        if (zPosition <= -20) return 0.0;
        
        // Clamp z-position to expected near range
        const clampedZ = Math.max(-20, Math.min(10, zPosition));
        
        // Linear glow intensity calculation for near characters
        // glow = (zPosition + 20) / 30
        const glowIntensity = (clampedZ + 20) / 30;
        
        return Math.max(0.0, Math.min(1.0, glowIntensity));
    }
    
    /**
     * Calculate color transition based on z-position for depth-based color effects
     * Maps z-position to color intensity and hue variations
     * At z=-100: darker, muted green (distant)
     * At z=-40:  standard Matrix green (middle)
     * At z=10:   bright, saturated green (near)
     */
    calculateColorTransition(zPosition) {
        // Clamp z-position to expected range
        const clampedZ = Math.max(-100, Math.min(10, zPosition));
        
        // Calculate color intensity based on distance (0 to 1)
        const normalizedPosition = (clampedZ + 100) / 110; // 0 to 1
        
        // Color intensity progression: darker in distance, brighter near camera
        const intensity = 0.3 + normalizedPosition * 0.7; // 0.3 to 1.0
        
        // Slight hue variation for visual interest
        const hueShift = normalizedPosition * 0.1; // Subtle hue variation
        
        // Create color with Matrix green base and distance-based intensity
        const baseGreen = 0x00ff00;
        const r = Math.floor((baseGreen >> 16) * intensity * (1 - hueShift));
        const g = Math.floor(((baseGreen >> 8) & 0xff) * intensity);
        const b = Math.floor((baseGreen & 0xff) * intensity * (1 + hueShift * 0.2));
        
        return {
            color: (r << 16) | (g << 8) | b,
            intensity: intensity,
            normalizedPosition: normalizedPosition
        };
    }
    
    /**
     * Apply depth sorting for correct transparency rendering
     * Sort all transparent characters back-to-front for proper alpha blending
     * Characters further from camera (lower z values) should render first
     */
    applyDepthSorting() {
        if (!this.sortingEnabled || !this.scene) return;
        
        // Optimize: only sort every 3 frames to maintain performance with up to 400 characters
        this.lastSortFrame++;
        if (this.lastSortFrame < 3) return;
        this.lastSortFrame = 0;
        
        // Collect all character meshes with their z-positions
        const meshesToSort = [];
        
        for (const stream of this.streams.values()) {
            for (const char of stream.characters) {
                if (char.mesh && char.alpha !== undefined && char.alpha > 0) {
                    meshesToSort.push({
                        mesh: char.mesh,
                        zPosition: char.position.z,
                        alpha: char.alpha
                    });
                }
            }
        }
        
        // Sort meshes back-to-front (furthest first) for correct transparency
        // Characters with lower z-values (further away) should render first
        meshesToSort.sort((a, b) => a.zPosition - b.zPosition);
        
        // Apply rendering order
        meshesToSort.forEach((item, index) => {
            // Set renderOrder to ensure correct depth sorting
            // Lower renderOrder renders first (back-to-front)
            item.mesh.renderOrder = index;
        });
    }
    
    /**
     * Get random number in range
     */
    getRandomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    /**
     * Get all active streams
     */
    getActiveStreams() {
        return Array.from(this.streams.values()).filter(stream => stream.isActive);
    }
    
    /**
     * Get total active character count
     */
    getActiveCharacterCount() {
        return this.totalCharacters;
    }
    
    /**
     * Maintain target stream density by creating new streams when needed
     */
    maintainStreamDensity() {
        const currentStreamCount = this.streams.size;
        const targetCount = Math.min(this.config.targetStreams, this.config.maxStreams);
        
        if (currentStreamCount < targetCount) {
            const streamsToCreate = targetCount - currentStreamCount;
            
            for (let i = 0; i < streamsToCreate; i++) {
                const newStream = this.createStream();
                if (newStream && this.scene) {
                    // Automatically add new stream to the scene
                    this.addStreamToScene(newStream, this.scene);
                    console.log(`Auto-spawned stream ${newStream.id} to maintain density (${currentStreamCount + i + 1}/${targetCount})`);
                } else {
                    break; // Hit capacity or initialization issue
                }
            }
        }
    }
    
    /**
     * Create and add a stream to the scene (convenience method)
     */
    createAndAddStreamToScene(scene) {
        const stream = this.createStream();
        if (stream && scene) {
            this.addStreamToScene(stream, scene);
        }
        return stream;
    }
    
    /**
     * Get performance statistics
     */
    getStats() {
        // Calculate scaling, velocity, and alpha statistics from active streams
        let minScale = Infinity;
        let maxScale = -Infinity;
        let avgScale = 0;
        let scaleCount = 0;
        
        let minVelocity = Infinity;
        let maxVelocity = -Infinity;
        let avgVelocity = 0;
        let velocityCount = 0;
        
        let minAlpha = Infinity;
        let maxAlpha = -Infinity;
        let avgAlpha = 0;
        let alphaCount = 0;
        
        // LOD statistics
        let lodCounts = {
            full: 0,
            medium: 0,
            low: 0
        };
        let totalLODDetail = 0;
        let lodCharacterCount = 0;
        
        for (const stream of this.streams.values()) {
            // Collect velocity stats from streams
            if (stream.velocity && stream.velocity.z !== undefined) {
                minVelocity = Math.min(minVelocity, stream.velocity.z);
                maxVelocity = Math.max(maxVelocity, stream.velocity.z);
                avgVelocity += stream.velocity.z;
                velocityCount++;
            }
            
            // Collect scaling and alpha stats from characters
            for (const char of stream.characters) {
                if (char.scale !== undefined) {
                    minScale = Math.min(minScale, char.scale);
                    maxScale = Math.max(maxScale, char.scale);
                    avgScale += char.scale;
                    scaleCount++;
                }
                
                if (char.alpha !== undefined) {
                    minAlpha = Math.min(minAlpha, char.alpha);
                    maxAlpha = Math.max(maxAlpha, char.alpha);
                    avgAlpha += char.alpha;
                    alphaCount++;
                }
                
                // Collect LOD stats from characters
                if (char.lodName !== undefined) {
                    lodCounts[char.lodName] = (lodCounts[char.lodName] || 0) + 1;
                    lodCharacterCount++;
                }
                
                if (char.lodDetail !== undefined) {
                    totalLODDetail += char.lodDetail;
                }
            }
        }
        
        avgScale = scaleCount > 0 ? avgScale / scaleCount : 0;
        avgVelocity = velocityCount > 0 ? avgVelocity / velocityCount : 0;
        avgAlpha = alphaCount > 0 ? avgAlpha / alphaCount : 0;
        
        const avgLODDetail = lodCharacterCount > 0 ? totalLODDetail / lodCharacterCount : 0;
        
        return {
            streamCount: this.streams.size,
            targetStreams: this.config.targetStreams,
            totalCharacters: this.totalCharacters,
            maxStreams: this.config.maxStreams,
            isInitialized: this.isInitialized,
            frustumCulling: {
                enabled: this.frustumCuller ? this.frustumCuller.config.enabled : false,
                visibleStreams: Array.from(this.streams.values()).filter(s => s.isVisibleInFrustum !== false).length,
                culledStreams: Array.from(this.streams.values()).filter(s => s.isVisibleInFrustum === false).length,
                cullingRatio: this.streams.size > 0 ? 
                    (Array.from(this.streams.values()).filter(s => s.isVisibleInFrustum === false).length / this.streams.size * 100).toFixed(1) : 0
            },
            scaling: {
                minScale: minScale === Infinity ? 0 : minScale,
                maxScale: maxScale === -Infinity ? 0 : maxScale,
                avgScale: avgScale
            },
            velocity: {
                minVelocity: minVelocity === Infinity ? 0 : minVelocity,
                maxVelocity: maxVelocity === -Infinity ? 0 : maxVelocity,
                avgVelocity: avgVelocity,
                accelerationEnabled: true
            },
            alpha: {
                minAlpha: minAlpha === Infinity ? 0 : minAlpha,
                maxAlpha: maxAlpha === -Infinity ? 0 : maxAlpha,
                avgAlpha: avgAlpha,
                alphaBlendingEnabled: true
            },
            pool: {
                activeStreams: this.streamPool.active.size,
                inactiveStreams: this.streamPool.inactive.length,
                totalCreated: this.streamPool.totalCreated,
                reuseCount: this.streamPool.reuseCount,
                poolEfficiency: this.streamPool.totalCreated > 0 ? 
                    (this.streamPool.reuseCount / this.streamPool.totalCreated * 100).toFixed(1) : 0,
                maxPoolSize: this.streamPool.maxPoolSize,
                maxActiveStreams: this.streamPool.maxActiveStreams
            },
            lod: {
                enabled: this.lodManager ? this.lodManager.config.enabled : true,
                lodCounts: lodCounts,
                totalCharacters: lodCharacterCount,
                avgDetailLevel: avgLODDetail.toFixed(2),
                distribution: {
                    full: lodCharacterCount > 0 ? ((lodCounts.full || 0) / lodCharacterCount * 100).toFixed(1) + '%' : '0%',
                    medium: lodCharacterCount > 0 ? ((lodCounts.medium || 0) / lodCharacterCount * 100).toFixed(1) + '%' : '0%',
                    low: lodCharacterCount > 0 ? ((lodCounts.low || 0) / lodCharacterCount * 100).toFixed(1) + '%' : '0%'
                },
                performanceGain: lodCharacterCount > 0 ? ((1 - avgLODDetail) * 100).toFixed(1) + '%' : '0%'
            }
        };
    }
    
    /**
     * Remove a stream by ID (for performance management)
     */
    removeStream(streamId) {
        if (this.streams.has(streamId)) {
            return this.destroyStream(streamId);
        }
        return false;
    }
    
    /**
     * Reduce active streams by specified count (for performance management)
     */
    reduceStreams(reductionCount) {
        if (reductionCount <= 0) return 0;
        
        const streamsArray = Array.from(this.streams.values());
        const streamsToRemove = streamsArray
            .filter(stream => stream.isActive)
            .slice(-reductionCount); // Remove newest streams first
        
        let actualReduced = 0;
        for (const stream of streamsToRemove) {
            if (this.removeStream(stream.id)) {
                actualReduced++;
            }
        }
        
        console.log(`StreamManager: Reduced ${actualReduced} streams for performance`);
        return actualReduced;
    }
    
    /**
     * Limit total characters by reducing streams and characters per stream
     */
    limitCharacters(maxCharacters) {
        if (this.totalCharacters <= maxCharacters) return;
        
        const reduction = this.totalCharacters - maxCharacters;
        let charactersRemoved = 0;
        
        // Strategy 1: Remove entire streams if we have too many
        const streamsArray = Array.from(this.streams.values());
        for (const stream of streamsArray) {
            if (charactersRemoved >= reduction) break;
            
            const streamCharCount = stream.characters.length;
            if (charactersRemoved + streamCharCount <= reduction) {
                if (this.removeStream(stream.id)) {
                    charactersRemoved += streamCharCount;
                }
            }
        }
        
        // Strategy 2: Reduce characters per stream if still over limit
        if (charactersRemoved < reduction) {
            const remainingReduction = reduction - charactersRemoved;
            const activeStreams = Array.from(this.streams.values());
            
            for (const stream of activeStreams) {
                if (charactersRemoved >= reduction) break;
                
                const charsToRemove = Math.min(
                    remainingReduction - charactersRemoved,
                    Math.max(0, stream.characters.length - this.config.charactersPerStream.min)
                );
                
                if (charsToRemove > 0) {
                    // Remove characters from end of stream
                    const removedChars = stream.characters.splice(-charsToRemove, charsToRemove);
                    
                    // Remove meshes from scene
                    for (const char of removedChars) {
                        if (char.mesh && this.scene) {
                            this.scene.remove(char.mesh);
                        }
                    }
                    
                    charactersRemoved += removedChars.length;
                }
            }
        }
        
        // Update total count
        this.updateTotalCharacterCount();
        
        console.log(`StreamManager: Limited characters to ${maxCharacters} (removed ${charactersRemoved})`);
        return charactersRemoved;
    }
    
    /**
     * Set performance target streams (for dynamic adjustment)
     */
    setTargetStreams(count) {
        const oldTarget = this.config.targetStreams;
        this.config.targetStreams = Math.max(1, Math.min(count, this.config.maxStreams));
        
        console.log(`StreamManager: Target streams updated from ${oldTarget} to ${this.config.targetStreams}`);
        
        // If we're over the new target, reduce streams
        if (this.streams.size > this.config.targetStreams) {
            const reduction = this.streams.size - this.config.targetStreams;
            this.reduceStreams(reduction);
        }
    }
    
    /**
     * Update total character count (for performance tracking)
     */
    updateTotalCharacterCount() {
        let count = 0;
        for (const stream of this.streams.values()) {
            count += stream.characters.length;
        }
        this.totalCharacters = count;
        return count;
    }
}