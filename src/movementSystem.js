import * as THREE from 'three';

export class MovementSystem {
    constructor(options = {}) {
        this.config = {
            // Z-axis movement (toward camera)
            baseZSpeed: 15, // Base speed units per second
            zSpeedVariation: 0.3, // ±30% variation
            minZSpeed: 5,
            maxZSpeed: 35,
            
            // Movement boundaries
            despawnZ: 60,  // Despawn when character passes camera
            spawnZ: -100,  // Default spawn distance
            
            // XY drift settings
            enableDrift: true,
            baseDriftSpeed: 1.0,
            driftVariation: 0.5,
            maxDriftSpeed: 3.0,
            
            // Boundary limits for drift
            boundaries: {
                xMin: -30,
                xMax: 30,
                yMin: -25,
                yMax: 25
            },
            
            // Movement smoothing
            enableSmoothing: true,
            smoothingFactor: 0.95, // Higher = more smoothing
            
            // Movement patterns
            enableTurbulence: false,
            turbulenceStrength: 0.5,
            turbulenceFrequency: 0.01,
            
            ...options
        };
        
        // Movement state tracking
        this.activeMovements = new Map(); // characterId -> movement data
        
        // Performance tracking
        this.stats = {
            charactersTracked: 0,
            movementsProcessed: 0,
            averageSpeed: 0,
            boundaryCorrections: 0
        };
        
        // Turbulence state
        this.turbulenceTime = 0;
        
        console.log('MovementSystem initialized');
    }
    
    // Register character for movement tracking
    registerCharacter(character, movementConfig = {}) {
        if (!character || !character.mesh) {
            console.warn('Invalid character for movement registration');
            return false;
        }
        
        const characterId = character.mesh.uuid;
        
        // Create movement data
        const movementData = {
            character: character,
            
            // Velocity components
            velocity: new THREE.Vector3(),
            baseVelocity: new THREE.Vector3(),
            driftVelocity: new THREE.Vector3(),
            
            // Speed settings
            zSpeed: this.generateZSpeed(movementConfig.speedLayer),
            driftSpeed: this.generateDriftSpeed(),
            
            // Movement state
            lastPosition: character.position.clone(),
            totalDistance: 0,
            age: 0,
            
            // Configuration
            speedLayer: movementConfig.speedLayer || 'medium',
            enableDrift: movementConfig.enableDrift !== false,
            enableTurbulence: movementConfig.enableTurbulence || this.config.enableTurbulence,
            
            // Smoothing
            smoothedVelocity: new THREE.Vector3(),
            
            // Custom overrides
            customZSpeed: movementConfig.zSpeed,
            customDriftSpeed: movementConfig.driftSpeed,
            
            // State
            isActive: true,
            lastUpdateTime: performance.now()
        };
        
        // Set initial velocity
        this.calculateInitialVelocity(movementData, movementConfig);
        
        this.activeMovements.set(characterId, movementData);
        this.stats.charactersTracked++;
        
        return true;
    }
    
    // Unregister character from movement tracking
    unregisterCharacter(character) {
        if (!character || !character.mesh) return false;
        
        const characterId = character.mesh.uuid;
        const removed = this.activeMovements.delete(characterId);
        
        if (removed) {
            this.stats.charactersTracked--;
        }
        
        return removed;
    }
    
    // Generate z-speed based on layer
    generateZSpeed(speedLayer = 'medium') {
        let baseSpeed = this.config.baseZSpeed;
        
        // Apply layer multipliers
        switch (speedLayer) {
            case 'slow':
            case 'background':
                baseSpeed *= 0.4; // 40% of base speed
                break;
            case 'fast':
            case 'foreground':
                baseSpeed *= 2.0; // 200% of base speed
                break;
            case 'very_fast':
                baseSpeed *= 3.0; // 300% of base speed
                break;
            case 'medium':
            default:
                baseSpeed *= 1.0; // 100% of base speed
        }
        
        // Add variation
        const variation = (Math.random() - 0.5) * 2 * this.config.zSpeedVariation;
        const finalSpeed = baseSpeed * (1 + variation);
        
        // Clamp to limits
        return Math.max(this.config.minZSpeed, Math.min(this.config.maxZSpeed, finalSpeed));
    }
    
    // Generate drift speed
    generateDriftSpeed() {
        if (!this.config.enableDrift) return 0;
        
        const baseSpeed = this.config.baseDriftSpeed;
        const variation = (Math.random() - 0.5) * 2 * this.config.driftVariation;
        const finalSpeed = baseSpeed * (1 + variation);
        
        return Math.max(0, Math.min(this.config.maxDriftSpeed, finalSpeed));
    }
    
    // Calculate initial velocity for character
    calculateInitialVelocity(movementData, config = {}) {
        const { character } = movementData;
        
        // Z-velocity (toward camera)
        const zVelocity = movementData.customZSpeed || movementData.zSpeed;
        
        // Drift velocity (XY movement)
        let xDrift = 0, yDrift = 0;
        
        if (movementData.enableDrift) {
            const driftMagnitude = movementData.customDriftSpeed || movementData.driftSpeed;
            const driftAngle = Math.random() * Math.PI * 2;
            
            xDrift = Math.cos(driftAngle) * driftMagnitude;
            yDrift = Math.sin(driftAngle) * driftMagnitude;
        }
        
        // Set base velocity
        movementData.baseVelocity.set(xDrift, yDrift, zVelocity);
        movementData.velocity.copy(movementData.baseVelocity);
        movementData.smoothedVelocity.copy(movementData.velocity);
        
        console.log(`Character movement initialized: z=${zVelocity.toFixed(1)}, drift=(${xDrift.toFixed(1)}, ${yDrift.toFixed(1)})`);
    }
    
    // Main update method
    update(deltaTime) {
        if (this.activeMovements.size === 0) return;
        
        this.turbulenceTime += deltaTime / 1000; // Convert to seconds
        
        for (const [characterId, movementData] of this.activeMovements) {
            if (!movementData.isActive) continue;
            
            try {
                this.updateCharacterMovement(movementData, deltaTime);
                this.stats.movementsProcessed++;
            } catch (error) {
                console.error(`Movement update failed for character ${characterId}:`, error);
                movementData.isActive = false;
            }
        }
        
        this.updateStats();
    }
    
    // Update individual character movement
    updateCharacterMovement(movementData, deltaTime) {
        const { character } = movementData;
        const deltaSeconds = deltaTime / 1000;
        
        // Store previous position
        movementData.lastPosition.copy(character.position);
        
        // Calculate new velocity
        this.calculateMovementVelocity(movementData, deltaTime);
        
        // Apply smoothing if enabled
        if (this.config.enableSmoothing) {
            this.applySmoothingToVelocity(movementData);
        }
        
        // Update position based on velocity
        const displacement = movementData.smoothedVelocity.clone().multiplyScalar(deltaSeconds);
        character.position.add(displacement);
        
        // Apply boundary corrections
        this.applyBoundaryCorrections(movementData);
        
        // Update movement tracking
        movementData.age += deltaTime;
        movementData.totalDistance += displacement.length();
        movementData.lastUpdateTime = performance.now();
        
        // Update mesh position
        if (character.mesh) {
            character.mesh.position.copy(character.position);
        }
    }
    
    // Calculate velocity including all effects
    calculateMovementVelocity(movementData, deltaTime) {
        // Start with base velocity
        movementData.velocity.copy(movementData.baseVelocity);
        
        // Add turbulence if enabled
        if (movementData.enableTurbulence) {
            this.addTurbulenceToVelocity(movementData);
        }
        
        // Add any additional effects here (wind, gravity, etc.)
    }
    
    // Add turbulence effects to velocity
    addTurbulenceToVelocity(movementData) {
        const { character } = movementData;
        const turbulence = this.config.turbulenceStrength;
        const frequency = this.config.turbulenceFrequency;
        
        // Generate turbulence based on position and time
        const turbulenceX = Math.sin(character.position.z * frequency + this.turbulenceTime * 2) * turbulence;
        const turbulenceY = Math.cos(character.position.x * frequency + this.turbulenceTime * 1.5) * turbulence;
        const turbulenceZ = Math.sin(character.position.y * frequency + this.turbulenceTime) * turbulence * 0.2;
        
        movementData.velocity.x += turbulenceX;
        movementData.velocity.y += turbulenceY;
        movementData.velocity.z += turbulenceZ;
    }
    
    // Apply velocity smoothing
    applySmoothingToVelocity(movementData) {
        const smoothing = this.config.smoothingFactor;
        
        movementData.smoothedVelocity.multiplyScalar(smoothing);
        movementData.smoothedVelocity.addScaledVector(movementData.velocity, 1 - smoothing);
    }
    
    // Apply boundary corrections to keep characters in bounds
    applyBoundaryCorrections(movementData) {
        const { character } = movementData;
        const { boundaries } = this.config;
        let corrected = false;
        
        // X boundaries
        if (character.position.x < boundaries.xMin) {
            character.position.x = boundaries.xMin;
            movementData.baseVelocity.x = Math.abs(movementData.baseVelocity.x);
            corrected = true;
        } else if (character.position.x > boundaries.xMax) {
            character.position.x = boundaries.xMax;
            movementData.baseVelocity.x = -Math.abs(movementData.baseVelocity.x);
            corrected = true;
        }
        
        // Y boundaries
        if (character.position.y < boundaries.yMin) {
            character.position.y = boundaries.yMin;
            movementData.baseVelocity.y = Math.abs(movementData.baseVelocity.y);
            corrected = true;
        } else if (character.position.y > boundaries.yMax) {
            character.position.y = boundaries.yMax;
            movementData.baseVelocity.y = -Math.abs(movementData.baseVelocity.y);
            corrected = true;
        }
        
        if (corrected) {
            this.stats.boundaryCorrections++;
        }
    }
    
    // Check if character should be despawned based on position
    shouldDespawnCharacter(character) {
        return character.position.z > this.config.despawnZ;
    }
    
    // Get characters that should be despawned
    getCharactersForDespawn() {
        const charactersToRemove = [];
        
        for (const [characterId, movementData] of this.activeMovements) {
            if (this.shouldDespawnCharacter(movementData.character)) {
                charactersToRemove.push(movementData.character);
            }
        }
        
        return charactersToRemove;
    }
    
    // Speed layer management
    setCharacterSpeedLayer(character, speedLayer) {
        if (!character || !character.mesh) return false;
        
        const characterId = character.mesh.uuid;
        const movementData = this.activeMovements.get(characterId);
        
        if (!movementData) return false;
        
        // Update speed layer
        movementData.speedLayer = speedLayer;
        movementData.zSpeed = this.generateZSpeed(speedLayer);
        
        // Recalculate velocity
        this.calculateInitialVelocity(movementData);
        
        return true;
    }
    
    // Get movement info for character
    getCharacterMovementInfo(character) {
        if (!character || !character.mesh) return null;
        
        const characterId = character.mesh.uuid;
        const movementData = this.activeMovements.get(characterId);
        
        if (!movementData) return null;
        
        return {
            speedLayer: movementData.speedLayer,
            zSpeed: movementData.zSpeed,
            driftSpeed: movementData.driftSpeed,
            velocity: movementData.velocity.clone(),
            totalDistance: movementData.totalDistance,
            age: movementData.age,
            isActive: movementData.isActive
        };
    }
    
    // Statistics and monitoring
    updateStats() {
        if (this.activeMovements.size === 0) return;
        
        let totalSpeed = 0;
        let activeCount = 0;
        
        for (const movementData of this.activeMovements.values()) {
            if (movementData.isActive) {
                totalSpeed += movementData.velocity.length();
                activeCount++;
            }
        }
        
        this.stats.averageSpeed = activeCount > 0 ? totalSpeed / activeCount : 0;
    }
    
    getStats() {
        return {
            ...this.stats,
            activeCharacters: this.activeMovements.size,
            turbulenceTime: this.turbulenceTime
        };
    }
    
    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('MovementSystem configuration updated');
    }
    
    getConfig() {
        return { ...this.config };
    }
    
    // Control methods
    setGlobalSpeedMultiplier(multiplier) {
        for (const movementData of this.activeMovements.values()) {
            movementData.baseVelocity.multiplyScalar(multiplier);
        }
        console.log(`Global speed multiplier set to: ${multiplier}`);
    }
    
    pauseCharacterMovement(character) {
        const movementData = this.getMovementData(character);
        if (movementData) {
            movementData.isActive = false;
        }
    }
    
    resumeCharacterMovement(character) {
        const movementData = this.getMovementData(character);
        if (movementData) {
            movementData.isActive = true;
        }
    }
    
    getMovementData(character) {
        if (!character || !character.mesh) return null;
        return this.activeMovements.get(character.mesh.uuid);
    }
    
    // Cleanup
    dispose() {
        this.activeMovements.clear();
        this.stats = {
            charactersTracked: 0,
            movementsProcessed: 0,
            averageSpeed: 0,
            boundaryCorrections: 0
        };
        console.log('MovementSystem disposed');
    }
}