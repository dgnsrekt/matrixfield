import * as THREE from 'three';

export class CharacterPool {
    constructor(characterSystem, materialManager, options = {}) {
        this.characterSystem = characterSystem;
        this.materialManager = materialManager;
        
        // Pool configuration
        this.config = {
            initialPoolSize: 200,
            maxPoolSize: 1000,
            growthRate: 50,
            maxActiveCharacters: 500,
            enableAutoGrowth: true,
            enableShrinking: true,
            shrinkThreshold: 0.3, // Shrink when utilization < 30%
            shrinkInterval: 10000, // Check every 10 seconds
            ...options
        };
        
        // Pool collections
        this.activePool = [];        // Characters currently in scene
        this.inactivePool = [];      // Available characters for reuse
        this.allCharacters = [];     // All character objects (for cleanup)
        
        // Pool statistics
        this.stats = {
            totalCreated: 0,
            currentActive: 0,
            currentInactive: 0,
            totalCapacity: 0,
            expansionEvents: 0,
            shrinkEvents: 0,
            spawnRequests: 0,
            spawnFailures: 0,
            despawnCount: 0,
            reuseCount: 0,
            memoryPeak: 0
        };
        
        // Pool management
        this.lastShrinkCheck = Date.now();
        this.isInitialized = false;
        
        this.initialize();
    }

    initialize() {
        try {
            console.log(`Initializing CharacterPool with ${this.config.initialPoolSize} characters...`);
            
            // Pre-allocate initial pool
            this.expandPool(this.config.initialPoolSize);
            
            this.isInitialized = true;
            this.updateStats();
            
            console.log('CharacterPool initialized successfully');
            console.log('Pool stats:', this.getPoolStats());
            
            return true;
        } catch (error) {
            console.error('Failed to initialize CharacterPool:', error);
            return false;
        }
    }

    // Pool expansion and management
    expandPool(count) {
        try {
            const startTime = performance.now();
            
            for (let i = 0; i < count; i++) {
                const characterObject = this.createCharacterObject();
                if (characterObject) {
                    this.inactivePool.push(characterObject);
                    this.allCharacters.push(characterObject);
                    this.stats.totalCreated++;
                } else {
                    console.warn(`Failed to create character object ${i + 1}/${count}`);
                    break;
                }
                
                // Check memory constraints
                if (this.allCharacters.length >= this.config.maxPoolSize) {
                    console.log(`Reached maximum pool size: ${this.config.maxPoolSize}`);
                    break;
                }
            }
            
            this.stats.expansionEvents++;
            this.updateStats();
            
            const duration = performance.now() - startTime;
            console.log(`Pool expanded by ${count} characters in ${duration.toFixed(2)}ms`);
            
            return true;
        } catch (error) {
            console.error('Pool expansion failed:', error);
            return false;
        }
    }

    createCharacterObject() {
        try {
            // Create character data object
            const characterData = {
                // Three.js objects
                mesh: null,
                geometry: null,
                material: null,
                
                // State management
                isActive: false,
                character: '',
                variant: 'rain',
                
                // Position and movement
                position: new THREE.Vector3(),
                velocity: new THREE.Vector3(),
                age: 0,
                maxAge: 10000, // 10 seconds default
                
                // Pool management
                poolIndex: -1,
                lastUsed: Date.now(),
                reuseCount: 0,
                
                // Methods
                reset: function() {
                    this.isActive = false;
                    this.character = '';
                    this.variant = 'rain';
                    this.position.set(0, 0, 0);
                    this.velocity.set(0, 0, 0);
                    this.age = 0;
                    this.maxAge = 10000;
                    this.poolIndex = -1;
                    this.lastUsed = Date.now();
                    this.reuseCount++;
                }
            };
            
            return characterData;
        } catch (error) {
            console.error('Failed to create character object:', error);
            return null;
        }
    }

    // Pool utilization and management
    checkAndGrow() {
        if (!this.config.enableAutoGrowth) return;
        
        const utilization = this.getUtilization();
        const needsGrowth = (
            utilization > 0.8 && // High utilization
            this.inactivePool.length < 10 && // Low available
            this.allCharacters.length < this.config.maxPoolSize // Not at max
        );
        
        if (needsGrowth) {
            const growthAmount = Math.min(
                this.config.growthRate,
                this.config.maxPoolSize - this.allCharacters.length
            );
            
            console.log(`Auto-growing pool by ${growthAmount} characters (utilization: ${(utilization * 100).toFixed(1)}%)`);
            this.expandPool(growthAmount);
        }
    }

    checkAndShrink() {
        if (!this.config.enableShrinking) return;
        
        const now = Date.now();
        if (now - this.lastShrinkCheck < this.config.shrinkInterval) return;
        
        this.lastShrinkCheck = now;
        
        const utilization = this.getUtilization();
        const canShrink = (
            utilization < this.config.shrinkThreshold &&
            this.inactivePool.length > this.config.growthRate * 2 &&
            this.allCharacters.length > this.config.initialPoolSize
        );
        
        if (canShrink) {
            const shrinkAmount = Math.min(
                this.config.growthRate,
                this.inactivePool.length - this.config.growthRate,
                this.allCharacters.length - this.config.initialPoolSize
            );
            
            this.shrinkPool(shrinkAmount);
        }
    }

    shrinkPool(count) {
        try {
            let shrunk = 0;
            
            // Remove from inactive pool first
            for (let i = this.inactivePool.length - 1; i >= 0 && shrunk < count; i--) {
                const character = this.inactivePool[i];
                
                // Dispose Three.js objects if they exist
                this.disposeCharacterObjects(character);
                
                // Remove from pools
                this.inactivePool.splice(i, 1);
                const allIndex = this.allCharacters.indexOf(character);
                if (allIndex !== -1) {
                    this.allCharacters.splice(allIndex, 1);
                }
                
                shrunk++;
            }
            
            this.stats.shrinkEvents++;
            this.updateStats();
            
            console.log(`Pool shrunk by ${shrunk} characters`);
        } catch (error) {
            console.error('Pool shrinking failed:', error);
        }
    }

    // Pool statistics and monitoring
    updateStats() {
        this.stats.currentActive = this.activePool.length;
        this.stats.currentInactive = this.inactivePool.length;
        this.stats.totalCapacity = this.allCharacters.length;
        this.stats.memoryPeak = Math.max(this.stats.memoryPeak, this.stats.totalCapacity);
    }

    getUtilization() {
        if (this.allCharacters.length === 0) return 0;
        return this.activePool.length / this.allCharacters.length;
    }

    getPoolStats() {
        this.updateStats();
        
        return {
            ...this.stats,
            utilization: this.getUtilization(),
            efficiency: this.stats.reuseCount / Math.max(1, this.stats.totalCreated),
            avgReusePerCharacter: this.stats.reuseCount / Math.max(1, this.stats.totalCreated),
            poolHealth: this.getPoolHealth()
        };
    }

    getPoolHealth() {
        const utilization = this.getUtilization();
        const hasInactive = this.inactivePool.length > 0;
        const belowMax = this.allCharacters.length < this.config.maxPoolSize;
        
        if (utilization > 0.9 && !hasInactive) return 'critical';
        if (utilization > 0.8) return 'warning';
        if (utilization > 0.5 && belowMax) return 'good';
        if (utilization < 0.3 && this.allCharacters.length > this.config.initialPoolSize) return 'oversized';
        return 'optimal';
    }

    // Pool validation and diagnostics
    validatePool() {
        const issues = [];
        
        // Check for duplicates
        const allIds = this.allCharacters.map((char, index) => index);
        const uniqueIds = new Set(allIds);
        if (allIds.length !== uniqueIds.size) {
            issues.push('Duplicate character objects detected');
        }
        
        // Check active/inactive consistency
        const totalAccounted = this.activePool.length + this.inactivePool.length;
        if (totalAccounted !== this.allCharacters.length) {
            issues.push(`Pool accounting mismatch: ${totalAccounted} vs ${this.allCharacters.length}`);
        }
        
        // Check for memory leaks
        const inactiveWithMesh = this.inactivePool.filter(char => char.mesh !== null).length;
        if (inactiveWithMesh > 0) {
            issues.push(`${inactiveWithMesh} inactive characters still have mesh objects`);
        }
        
        return {
            isValid: issues.length === 0,
            issues: issues,
            stats: this.getPoolStats()
        };
    }

    // Resource management
    disposeCharacterObjects(character) {
        try {
            if (character.geometry) {
                character.geometry.dispose();
                character.geometry = null;
            }
            
            if (character.material && this.materialManager) {
                this.materialManager.returnMaterial(character.material, character.variant);
                character.material = null;
            }
            
            if (character.mesh) {
                character.mesh = null;
            }
        } catch (error) {
            console.error('Failed to dispose character objects:', error);
        }
    }

    // Character lifecycle management
    spawn(scene, spawnConfig = {}) {
        try {
            this.stats.spawnRequests++;
            
            // Check if we can spawn
            if (this.activePool.length >= this.config.maxActiveCharacters) {
                this.stats.spawnFailures++;
                return null;
            }
            
            // Get character from inactive pool
            let character = this.getInactiveCharacter();
            if (!character) {
                this.stats.spawnFailures++;
                return null;
            }
            
            // Initialize character for spawning
            const success = this.initializeCharacterForSpawn(character, spawnConfig);
            if (!success) {
                this.returnToInactivePool(character);
                this.stats.spawnFailures++;
                return null;
            }
            
            // Create Three.js objects
            const meshSuccess = this.createCharacterMesh(character);
            if (!meshSuccess) {
                this.returnToInactivePool(character);
                this.stats.spawnFailures++;
                return null;
            }
            
            // Add to scene and active pool
            scene.add(character.mesh);
            this.activePool.push(character);
            character.isActive = true;
            
            this.updateStats();
            this.checkAndGrow();
            
            return character;
        } catch (error) {
            console.error('Character spawn failed:', error);
            this.stats.spawnFailures++;
            return null;
        }
    }

    getInactiveCharacter() {
        if (this.inactivePool.length > 0) {
            return this.inactivePool.pop();
        }
        
        // Try to grow pool if allowed
        if (this.config.enableAutoGrowth && this.allCharacters.length < this.config.maxPoolSize) {
            this.expandPool(Math.min(this.config.growthRate, this.config.maxPoolSize - this.allCharacters.length));
            return this.inactivePool.length > 0 ? this.inactivePool.pop() : null;
        }
        
        return null;
    }

    initializeCharacterForSpawn(character, spawnConfig) {
        try {
            // Reset character state
            character.reset();
            
            // Apply spawn configuration
            character.character = spawnConfig.character || this.characterSystem.getRandomMatrixCharacter();
            character.variant = spawnConfig.variant || 'rain';
            character.maxAge = spawnConfig.maxAge || (5000 + Math.random() * 10000); // 5-15 seconds
            
            // Set initial position (will be set by spawn controller)
            character.position.copy(spawnConfig.position || new THREE.Vector3(0, 20, -50));
            
            // Set initial velocity (will be set by movement system)
            character.velocity.copy(spawnConfig.velocity || new THREE.Vector3(0, -5, 10));
            
            return true;
        } catch (error) {
            console.error('Character initialization failed:', error);
            return false;
        }
    }

    createCharacterMesh(character) {
        try {
            // Get geometry from character system
            character.geometry = this.characterSystem.getCharacterGeometry(character.character);
            if (!character.geometry) {
                console.warn(`Failed to get geometry for character: ${character.character}`);
                return false;
            }
            
            // Get material from material manager
            character.material = this.materialManager.getMaterial(character.variant);
            if (!character.material) {
                console.warn(`Failed to get material for variant: ${character.variant}`);
                return false;
            }
            
            // Create mesh
            character.mesh = new THREE.Mesh(character.geometry, character.material.getMaterial());
            character.mesh.position.copy(character.position);
            
            // Store reference to character data in mesh
            character.mesh.userData.characterData = character;
            
            return true;
        } catch (error) {
            console.error('Character mesh creation failed:', error);
            return false;
        }
    }

    update(deltaTime, scene) {
        try {
            const toRemove = [];
            
            for (let i = 0; i < this.activePool.length; i++) {
                const character = this.activePool[i];
                
                // Update character age
                character.age += deltaTime;
                
                // Update position based on velocity
                character.position.add(
                    character.velocity.clone().multiplyScalar(deltaTime / 1000)
                );
                
                // Update mesh position
                if (character.mesh) {
                    character.mesh.position.copy(character.position);
                }
                
                // Check if character should be despawned
                if (this.shouldDespawn(character)) {
                    toRemove.push(i);
                }
            }
            
            // Remove characters that need despawning (reverse order to maintain indices)
            for (let i = toRemove.length - 1; i >= 0; i--) {
                const index = toRemove[i];
                const character = this.activePool[index];
                this.despawn(character, scene);
            }
            
            this.updateStats();
            this.checkAndShrink();
            
        } catch (error) {
            console.error('Character pool update failed:', error);
        }
    }

    shouldDespawn(character) {
        // Age-based despawning
        if (character.age >= character.maxAge) {
            return true;
        }
        
        // Position-based despawning (off-screen)
        if (character.position.z > 60) { // Too close to camera
            return true;
        }
        
        if (character.position.z < -100) { // Too far from camera
            return true;
        }
        
        // Y-position bounds (fell off screen)
        if (character.position.y < -30 || character.position.y > 30) {
            return true;
        }
        
        return false;
    }

    despawn(character, scene) {
        try {
            // Remove from scene
            if (character.mesh && scene) {
                scene.remove(character.mesh);
            }
            
            // Remove from active pool
            const activeIndex = this.activePool.indexOf(character);
            if (activeIndex !== -1) {
                this.activePool.splice(activeIndex, 1);
            }
            
            // Clean up Three.js objects
            this.cleanupCharacterMesh(character);
            
            // Reset character and return to inactive pool
            character.reset();
            this.returnToInactivePool(character);
            
            this.stats.despawnCount++;
            this.updateStats();
            
        } catch (error) {
            console.error('Character despawn failed:', error);
        }
    }

    cleanupCharacterMesh(character) {
        try {
            // Return material to manager
            if (character.material && this.materialManager) {
                this.materialManager.returnMaterial(character.material, character.variant);
                character.material = null;
            }
            
            // Return geometry to character system (handled by character system)
            if (character.geometry && this.characterSystem) {
                this.characterSystem.returnGeometry(character.geometry, character.character);
                character.geometry = null;
            }
            
            // Clear mesh
            if (character.mesh) {
                character.mesh.userData.characterData = null;
                character.mesh = null;
            }
            
        } catch (error) {
            console.error('Character mesh cleanup failed:', error);
        }
    }

    returnToInactivePool(character) {
        character.isActive = false;
        this.inactivePool.push(character);
        this.stats.reuseCount++;
    }

    // Batch operations for efficiency
    spawnBatch(scene, count, spawnConfig = {}) {
        const spawned = [];
        
        for (let i = 0; i < count; i++) {
            const character = this.spawn(scene, spawnConfig);
            if (character) {
                spawned.push(character);
            } else {
                break; // Stop if we can't spawn more
            }
        }
        
        return spawned;
    }

    despawnAll(scene) {
        try {
            const activeCharacters = [...this.activePool]; // Copy array
            
            for (const character of activeCharacters) {
                this.despawn(character, scene);
            }
            
            console.log(`Despawned ${activeCharacters.length} characters`);
        } catch (error) {
            console.error('Despawn all failed:', error);
        }
    }

    // Active character management
    getActiveCharacters() {
        return [...this.activePool]; // Return copy
    }

    getActiveCharacterCount() {
        return this.activePool.length;
    }

    getCharacterByMesh(mesh) {
        return mesh.userData.characterData || null;
    }

    // Configuration management
    updateConfig(newConfig) {
        const oldConfig = { ...this.config };
        this.config = { ...this.config, ...newConfig };
        
        console.log('Pool configuration updated:', {
            old: oldConfig,
            new: this.config
        });
        
        // Apply immediate changes if needed
        if (newConfig.maxPoolSize && newConfig.maxPoolSize < this.allCharacters.length) {
            const excess = this.allCharacters.length - newConfig.maxPoolSize;
            this.shrinkPool(excess);
        }
    }

    getConfig() {
        return { ...this.config };
    }

    // Pool cleanup and disposal
    dispose() {
        try {
            console.log('Disposing CharacterPool...');
            
            // Dispose all character objects
            for (const character of this.allCharacters) {
                this.disposeCharacterObjects(character);
            }
            
            // Clear all pools
            this.activePool.length = 0;
            this.inactivePool.length = 0;
            this.allCharacters.length = 0;
            
            // Reset stats
            this.stats = {
                totalCreated: 0,
                currentActive: 0,
                currentInactive: 0,
                totalCapacity: 0,
                expansionEvents: 0,
                shrinkEvents: 0,
                spawnRequests: 0,
                spawnFailures: 0,
                despawnCount: 0,
                reuseCount: 0,
                memoryPeak: 0
            };
            
            this.isInitialized = false;
            
            console.log('CharacterPool disposed');
        } catch (error) {
            console.error('CharacterPool disposal failed:', error);
        }
    }
}