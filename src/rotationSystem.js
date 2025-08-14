import * as THREE from 'three';

export class RotationSystem {
    constructor(options = {}) {
        this.config = {
            // Global rotation settings
            enableRotation: true,
            globalRotationMultiplier: 1.0,
            
            // Base rotation speeds (radians per second)
            baseRotationSpeeds: {
                x: 0.5,  // Pitch
                y: 1.2,  // Yaw (most visible)
                z: 0.3   // Roll
            },
            
            // Rotation variation
            speedVariation: 0.6, // ±60% variation in speeds
            directionRandomization: true, // Randomize rotation directions
            
            // Axis-specific settings
            axisSettings: {
                x: { 
                    enabled: true, 
                    speedMultiplier: 1.0,
                    probabilityOfReverse: 0.3 
                },
                y: { 
                    enabled: true, 
                    speedMultiplier: 1.0,
                    probabilityOfReverse: 0.5 
                },
                z: { 
                    enabled: true, 
                    speedMultiplier: 0.7,
                    probabilityOfReverse: 0.4 
                }
            },
            
            // Speed layer modifiers
            layerRotationModifiers: {
                'far_background': 0.3,   // Slower rotation for distant chars
                'background': 0.6,
                'middle': 1.0,           // Base rotation speed
                'foreground': 1.4,       // Faster rotation for close chars
                'near_foreground': 1.8
            },
            
            // Advanced rotation patterns
            enableWobble: true,
            wobbleStrength: 0.2,
            wobbleFrequency: 0.8,
            
            enableTumbling: false,
            tumblingProbability: 0.1,
            tumblingSpeedMultiplier: 2.5,
            
            // Smoothing and interpolation
            enableSmoothing: true,
            smoothingFactor: 0.95,
            
            // Performance optimizations
            enableLOD: true, // Level of detail based on distance
            lodDistanceThreshold: 50,
            lodRotationReduction: 0.4,
            
            ...options
        };
        
        // Character rotation tracking
        this.characterRotations = new Map(); // characterId -> rotation data
        
        // Wobble state (global time-based effects)
        this.wobbleTime = 0;
        
        // Statistics
        this.stats = {
            charactersTracked: 0,
            rotationsProcessed: 0,
            tumblingCharacters: 0,
            lodReductions: 0
        };
        
        console.log('RotationSystem initialized');
    }
    
    // Register character for rotation tracking
    registerCharacter(character, rotationConfig = {}) {
        if (!character || !character.mesh) {
            console.warn('Invalid character for rotation registration');
            return false;
        }
        
        const characterId = character.mesh.uuid;
        
        // Generate rotation configuration for this character
        const rotationData = {
            character: character,
            
            // Rotation velocities (radians per second)
            rotationVelocity: new THREE.Vector3(),
            baseRotationVelocity: new THREE.Vector3(),
            currentRotationVelocity: new THREE.Vector3(),
            
            // Rotation state
            totalRotation: new THREE.Vector3(),
            
            // Character-specific settings
            speedLayer: rotationConfig.speedLayer || 'middle',
            enableWobble: rotationConfig.enableWobble !== false,
            enableTumbling: rotationConfig.enableTumbling || 
                           (Math.random() < this.config.tumblingProbability),
            
            // Wobble parameters (if enabled)
            wobblePhase: {
                x: Math.random() * Math.PI * 2,
                y: Math.random() * Math.PI * 2,
                z: Math.random() * Math.PI * 2
            },
            wobbleAmplitude: {
                x: (Math.random() * 0.5 + 0.5) * this.config.wobbleStrength,
                y: (Math.random() * 0.5 + 0.5) * this.config.wobbleStrength,
                z: (Math.random() * 0.5 + 0.5) * this.config.wobbleStrength
            },
            
            // Smoothing
            smoothedRotationVelocity: new THREE.Vector3(),
            
            // State tracking
            isActive: true,
            isTumbling: false,
            lastUpdateTime: performance.now(),
            age: 0
        };
        
        // Generate initial rotation velocities
        this.generateRotationVelocities(rotationData, rotationConfig);
        
        // Apply tumbling if enabled
        if (rotationData.enableTumbling) {
            this.applyTumblingEffect(rotationData);
        }
        
        this.characterRotations.set(characterId, rotationData);
        this.stats.charactersTracked++;
        
        if (rotationData.isTumbling) {
            this.stats.tumblingCharacters++;
        }
        
        return true;
    }
    
    // Unregister character from rotation tracking
    unregisterCharacter(character) {
        if (!character || !character.mesh) return false;
        
        const characterId = character.mesh.uuid;
        const rotationData = this.characterRotations.get(characterId);
        
        if (rotationData) {
            if (rotationData.isTumbling) {
                this.stats.tumblingCharacters = Math.max(0, this.stats.tumblingCharacters - 1);
            }
            
            this.characterRotations.delete(characterId);
            this.stats.charactersTracked = Math.max(0, this.stats.charactersTracked - 1);
            return true;
        }
        
        return false;
    }
    
    // Generate rotation velocities for character
    generateRotationVelocities(rotationData, config = {}) {
        const { baseRotationSpeeds, axisSettings, speedVariation } = this.config;
        
        // Get layer-based speed modifier
        const layerModifier = this.config.layerRotationModifiers[rotationData.speedLayer] || 1.0;
        
        // Generate rotation velocities for each axis
        ['x', 'y', 'z'].forEach(axis => {
            if (!axisSettings[axis].enabled) {
                rotationData.baseRotationVelocity[axis] = 0;
                return;
            }
            
            // Start with base speed
            let speed = baseRotationSpeeds[axis];
            
            // Apply axis-specific multiplier
            speed *= axisSettings[axis].speedMultiplier;
            
            // Apply layer modifier
            speed *= layerModifier;
            
            // Apply global multiplier
            speed *= this.config.globalRotationMultiplier;
            
            // Add speed variation
            const variation = (Math.random() - 0.5) * 2 * speedVariation;
            speed *= (1 + variation);
            
            // Randomize direction
            if (this.config.directionRandomization && 
                Math.random() < axisSettings[axis].probabilityOfReverse) {
                speed *= -1;
            }
            
            rotationData.baseRotationVelocity[axis] = speed;
        });
        
        // Copy to current velocity
        rotationData.rotationVelocity.copy(rotationData.baseRotationVelocity);
        rotationData.currentRotationVelocity.copy(rotationData.baseRotationVelocity);
        rotationData.smoothedRotationVelocity.copy(rotationData.baseRotationVelocity);
        
        console.log(`Character rotation initialized: (${rotationData.baseRotationVelocity.x.toFixed(2)}, ${rotationData.baseRotationVelocity.y.toFixed(2)}, ${rotationData.baseRotationVelocity.z.toFixed(2)})`);
    }
    
    // Apply tumbling effect to character
    applyTumblingEffect(rotationData) {
        const multiplier = this.config.tumblingSpeedMultiplier;
        
        rotationData.baseRotationVelocity.multiplyScalar(multiplier);
        rotationData.isTumbling = true;
        
        console.log('Tumbling effect applied to character');
    }
    
    // Main update method
    update(deltaTime) {
        if (this.characterRotations.size === 0) return;
        
        this.wobbleTime += deltaTime / 1000; // Convert to seconds
        
        for (const [characterId, rotationData] of this.characterRotations) {
            if (!rotationData.isActive) continue;
            
            try {
                this.updateCharacterRotation(rotationData, deltaTime);
                this.stats.rotationsProcessed++;
            } catch (error) {
                console.error(`Rotation update failed for character ${characterId}:`, error);
                rotationData.isActive = false;
            }
        }
    }
    
    // Update individual character rotation
    updateCharacterRotation(rotationData, deltaTime) {
        const { character } = rotationData;
        const deltaSeconds = deltaTime / 1000;
        
        // Calculate current rotation velocity
        this.calculateRotationVelocity(rotationData, deltaTime);
        
        // Apply smoothing if enabled
        if (this.config.enableSmoothing) {
            this.applySmoothingToRotation(rotationData);
        }
        
        // Apply level of detail optimization
        if (this.config.enableLOD) {
            this.applyLODOptimization(rotationData);
        }
        
        // Update rotation based on velocity
        const rotationDelta = rotationData.smoothedRotationVelocity.clone().multiplyScalar(deltaSeconds);
        
        // Apply rotation to mesh
        if (character.mesh) {
            character.mesh.rotation.x += rotationDelta.x;
            character.mesh.rotation.y += rotationDelta.y;
            character.mesh.rotation.z += rotationDelta.z;
        }
        
        // Track total rotation
        rotationData.totalRotation.add(rotationDelta);
        
        // Update age
        rotationData.age += deltaTime;
        rotationData.lastUpdateTime = performance.now();
    }
    
    // Calculate rotation velocity including all effects
    calculateRotationVelocity(rotationData, deltaTime) {
        // Start with base velocity
        rotationData.currentRotationVelocity.copy(rotationData.baseRotationVelocity);
        
        // Add wobble effect if enabled
        if (rotationData.enableWobble && this.config.enableWobble) {
            this.addWobbleEffect(rotationData);
        }
        
        // Copy to rotation velocity
        rotationData.rotationVelocity.copy(rotationData.currentRotationVelocity);
    }
    
    // Add wobble effect to rotation
    addWobbleEffect(rotationData) {
        const { wobblePhase, wobbleAmplitude } = rotationData;
        const frequency = this.config.wobbleFrequency;
        
        // Calculate wobble for each axis
        const wobbleX = Math.sin(this.wobbleTime * frequency + wobblePhase.x) * wobbleAmplitude.x;
        const wobbleY = Math.cos(this.wobbleTime * frequency * 1.3 + wobblePhase.y) * wobbleAmplitude.y;
        const wobbleZ = Math.sin(this.wobbleTime * frequency * 0.8 + wobblePhase.z) * wobbleAmplitude.z;
        
        // Add wobble to current velocity
        rotationData.currentRotationVelocity.x += wobbleX;
        rotationData.currentRotationVelocity.y += wobbleY;
        rotationData.currentRotationVelocity.z += wobbleZ;
    }
    
    // Apply rotation smoothing
    applySmoothingToRotation(rotationData) {
        const smoothing = this.config.smoothingFactor;
        
        rotationData.smoothedRotationVelocity.multiplyScalar(smoothing);
        rotationData.smoothedRotationVelocity.addScaledVector(
            rotationData.rotationVelocity, 
            1 - smoothing
        );
    }
    
    // Apply level of detail optimization
    applyLODOptimization(rotationData) {
        if (!rotationData.character.position) return;
        
        const distance = rotationData.character.position.length();
        
        if (distance > this.config.lodDistanceThreshold) {
            const reduction = this.config.lodRotationReduction;
            rotationData.currentRotationVelocity.multiplyScalar(1 - reduction);
            this.stats.lodReductions++;
        }
    }
    
    // Speed layer management
    setCharacterSpeedLayer(character, speedLayer) {
        if (!character || !character.mesh) return false;
        
        const characterId = character.mesh.uuid;
        const rotationData = this.characterRotations.get(characterId);
        
        if (!rotationData) return false;
        
        // Update speed layer
        rotationData.speedLayer = speedLayer;
        
        // Regenerate rotation velocities with new layer
        this.generateRotationVelocities(rotationData);
        
        return true;
    }
    
    // Get rotation info for character
    getCharacterRotationInfo(character) {
        if (!character || !character.mesh) return null;
        
        const characterId = character.mesh.uuid;
        const rotationData = this.characterRotations.get(characterId);
        
        if (!rotationData) return null;
        
        return {
            speedLayer: rotationData.speedLayer,
            baseVelocity: rotationData.baseRotationVelocity.clone(),
            currentVelocity: rotationData.currentRotationVelocity.clone(),
            totalRotation: rotationData.totalRotation.clone(),
            isTumbling: rotationData.isTumbling,
            enableWobble: rotationData.enableWobble,
            age: rotationData.age,
            isActive: rotationData.isActive
        };
    }
    
    // Control methods
    setGlobalRotationMultiplier(multiplier) {
        this.config.globalRotationMultiplier = multiplier;
        
        // Update all active characters
        for (const rotationData of this.characterRotations.values()) {
            this.generateRotationVelocities(rotationData);
        }
        
        console.log(`Global rotation multiplier set to: ${multiplier}`);
    }
    
    enableTumblingForCharacter(character) {
        const rotationData = this.getRotationData(character);
        if (rotationData && !rotationData.isTumbling) {
            this.applyTumblingEffect(rotationData);
            this.stats.tumblingCharacters++;
        }
    }
    
    disableTumblingForCharacter(character) {
        const rotationData = this.getRotationData(character);
        if (rotationData && rotationData.isTumbling) {
            rotationData.isTumbling = false;
            this.generateRotationVelocities(rotationData); // Reset to normal speeds
            this.stats.tumblingCharacters = Math.max(0, this.stats.tumblingCharacters - 1);
        }
    }
    
    pauseCharacterRotation(character) {
        const rotationData = this.getRotationData(character);
        if (rotationData) {
            rotationData.isActive = false;
        }
    }
    
    resumeCharacterRotation(character) {
        const rotationData = this.getRotationData(character);
        if (rotationData) {
            rotationData.isActive = true;
        }
    }
    
    getRotationData(character) {
        if (!character || !character.mesh) return null;
        return this.characterRotations.get(character.mesh.uuid);
    }
    
    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('RotationSystem configuration updated');
    }
    
    updateAxisSettings(axis, settings) {
        if (!['x', 'y', 'z'].includes(axis)) {
            console.warn(`Invalid axis: ${axis}`);
            return false;
        }
        
        this.config.axisSettings[axis] = { ...this.config.axisSettings[axis], ...settings };
        
        // Regenerate velocities for all characters
        for (const rotationData of this.characterRotations.values()) {
            this.generateRotationVelocities(rotationData);
        }
        
        console.log(`Axis ${axis} settings updated`);
        return true;
    }
    
    // Statistics
    getStats() {
        return {
            ...this.stats,
            activeCharacters: this.characterRotations.size,
            wobbleTime: this.wobbleTime,
            tumblingPercentage: this.stats.charactersTracked > 0 ? 
                (this.stats.tumblingCharacters / this.stats.charactersTracked) * 100 : 0
        };
    }
    
    // Debug and monitoring
    logRotationStatus() {
        console.log('=== RotationSystem Status ===');
        console.log('Stats:', this.getStats());
        console.log('Config:', {
            enableRotation: this.config.enableRotation,
            globalMultiplier: this.config.globalRotationMultiplier,
            enableWobble: this.config.enableWobble,
            enableTumbling: this.config.enableTumbling
        });
    }
    
    // Cleanup
    dispose() {
        this.characterRotations.clear();
        this.stats = {
            charactersTracked: 0,
            rotationsProcessed: 0,
            tumblingCharacters: 0,
            lodReductions: 0
        };
        
        console.log('RotationSystem disposed');
    }
}