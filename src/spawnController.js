import * as THREE from 'three';

export class SpawnController {
    constructor(characterPool, options = {}) {
        this.characterPool = characterPool;
        
        // Spawn configuration
        this.config = {
            // Spawn rate settings
            baseSpawnRate: 5, // characters per second
            maxSpawnRate: 20,
            minSpawnRate: 1,
            
            // Density management
            targetDensity: 100, // target active characters
            maxDensity: 200,
            densityThreshold: 0.8, // reduce spawn rate when above this
            
            // Spawn positioning
            spawnArea: {
                xMin: -20,
                xMax: 20,
                yMin: -15,
                yMax: 15,
                zPosition: -60 // Far plane
            },
            
            // Movement patterns
            velocity: {
                zMin: 8,  // Movement toward camera
                zMax: 15,
                yMin: -2, // Slight downward drift
                yMax: 1,
                xMin: -1, // Horizontal drift
                xMax: 1
            },
            
            // Spawn timing
            spawnJitter: 0.3, // Randomness factor (0-1)
            burstMode: false,
            burstSize: 10,
            burstInterval: 2000, // ms
            
            // Performance throttling
            enablePerformanceThrottling: true,
            targetFPS: 55,
            minFPS: 30,
            
            ...options
        };
        
        // Spawn state
        this.lastSpawnTime = 0;
        this.spawnAccumulator = 0;
        this.nextSpawnDelay = this.calculateSpawnDelay();
        this.currentSpawnRate = this.config.baseSpawnRate;
        
        // Burst state
        this.lastBurstTime = 0;
        this.burstCharactersSpawned = 0;
        this.inBurstMode = false;
        
        // Performance tracking
        this.performanceHistory = [];
        this.lastPerformanceCheck = Date.now();
        
        // Statistics
        this.stats = {
            totalSpawned: 0,
            spawnRequests: 0,
            spawnFailures: 0,
            densityAdjustments: 0,
            performanceThrottles: 0,
            averageSpawnRate: 0,
            burstCount: 0
        };
        
        console.log('SpawnController initialized');
    }

    // Main spawn update method
    update(deltaTime, scene, performanceInfo = null) {
        try {
            const currentTime = Date.now();
            
            // Update performance tracking
            if (performanceInfo) {
                this.updatePerformanceTracking(performanceInfo);
            }
            
            // Adjust spawn rate based on density and performance
            this.adjustSpawnRate();
            
            // Handle burst mode
            if (this.config.burstMode) {
                this.updateBurstMode(currentTime, scene);
            } else {
                // Normal continuous spawning
                this.updateContinuousSpawning(deltaTime, scene);
            }
            
            this.updateStats();
            
        } catch (error) {
            console.error('SpawnController update failed:', error);
        }
    }

    updateContinuousSpawning(deltaTime, scene) {
        this.spawnAccumulator += deltaTime;
        
        // Check if it's time to spawn
        if (this.spawnAccumulator >= this.nextSpawnDelay) {
            const spawned = this.attemptSpawn(scene);
            
            if (spawned) {
                this.stats.totalSpawned++;
                this.stats.spawnRequests++;
                
                // Calculate next spawn time with jitter
                this.nextSpawnDelay = this.calculateSpawnDelay();
                this.spawnAccumulator = 0;
            } else {
                this.stats.spawnFailures++;
                // Retry more frequently if spawn failed
                this.spawnAccumulator = Math.max(0, this.spawnAccumulator - deltaTime * 0.5);
            }
        }
    }

    updateBurstMode(currentTime, scene) {
        // Check if it's time for a new burst
        if (!this.inBurstMode && currentTime - this.lastBurstTime >= this.config.burstInterval) {
            this.startBurst();
        }
        
        // Continue current burst
        if (this.inBurstMode) {
            this.continueBurst(scene);
        }
    }

    startBurst() {
        this.inBurstMode = true;
        this.burstCharactersSpawned = 0;
        this.stats.burstCount++;
        console.log(`Starting spawn burst (${this.config.burstSize} characters)`);
    }

    continueBurst(scene) {
        if (this.burstCharactersSpawned < this.config.burstSize) {
            const spawned = this.attemptSpawn(scene);
            
            if (spawned) {
                this.burstCharactersSpawned++;
                this.stats.totalSpawned++;
                this.stats.spawnRequests++;
            } else {
                this.stats.spawnFailures++;
            }
        } else {
            // Burst complete
            this.inBurstMode = false;
            this.lastBurstTime = Date.now();
        }
    }

    attemptSpawn(scene) {
        try {
            // Check density limits
            const currentDensity = this.characterPool.getActiveCharacterCount();
            if (currentDensity >= this.config.maxDensity) {
                return false;
            }
            
            // Create spawn configuration
            const spawnConfig = this.generateSpawnConfig();
            
            // Attempt to spawn character
            const character = this.characterPool.spawn(scene, spawnConfig);
            
            return character !== null;
        } catch (error) {
            console.error('Spawn attempt failed:', error);
            return false;
        }
    }

    generateSpawnConfig() {
        return {
            position: this.generateSpawnPosition(),
            velocity: this.generateSpawnVelocity(),
            character: this.selectCharacter(),
            variant: this.selectVariant(),
            maxAge: this.generateLifespan()
        };
    }

    generateSpawnPosition() {
        const { xMin, xMax, yMin, yMax, zPosition } = this.config.spawnArea;
        
        return new THREE.Vector3(
            xMin + Math.random() * (xMax - xMin),
            yMin + Math.random() * (yMax - yMin),
            zPosition + (Math.random() - 0.5) * 10 // Some z variation
        );
    }

    generateSpawnVelocity() {
        const vel = this.config.velocity;
        
        return new THREE.Vector3(
            vel.xMin + Math.random() * (vel.xMax - vel.xMin),
            vel.yMin + Math.random() * (vel.yMax - vel.yMin),
            vel.zMin + Math.random() * (vel.zMax - vel.zMin)
        );
    }

    selectCharacter() {
        // Could be enhanced with character selection logic
        // For now, let the character system choose randomly
        return null; // Will use random Matrix character
    }

    selectVariant() {
        // Weighted selection of material variants
        const variants = [
            { name: 'rain', weight: 70 },
            { name: 'foreground', weight: 15 },
            { name: 'background', weight: 10 },
            { name: 'highlight', weight: 5 }
        ];
        
        const totalWeight = variants.reduce((sum, v) => sum + v.weight, 0);
        let random = Math.random() * totalWeight;
        
        for (const variant of variants) {
            random -= variant.weight;
            if (random <= 0) {
                return variant.name;
            }
        }
        
        return 'rain'; // Fallback
    }

    generateLifespan() {
        // Lifespan based on movement speed - slower characters live longer
        const baseLifespan = 8000; // 8 seconds
        const variation = 4000; // ±4 seconds
        return baseLifespan + (Math.random() - 0.5) * variation;
    }

    // Spawn rate adjustment
    adjustSpawnRate() {
        const currentDensity = this.characterPool.getActiveCharacterCount();
        const densityRatio = currentDensity / this.config.targetDensity;
        
        // Density-based adjustment
        if (densityRatio > this.config.densityThreshold) {
            // Reduce spawn rate when approaching max density
            const reductionFactor = Math.max(0.1, 1 - (densityRatio - this.config.densityThreshold) * 2);
            this.currentSpawnRate = this.config.baseSpawnRate * reductionFactor;
            this.stats.densityAdjustments++;
        } else if (densityRatio < 0.5) {
            // Increase spawn rate when density is low
            this.currentSpawnRate = Math.min(this.config.maxSpawnRate, this.config.baseSpawnRate * 1.5);
        } else {
            // Normal spawn rate
            this.currentSpawnRate = this.config.baseSpawnRate;
        }
        
        // Performance-based adjustment
        if (this.config.enablePerformanceThrottling) {
            this.applyPerformanceThrottling();
        }
        
        // Clamp to limits
        this.currentSpawnRate = Math.max(
            this.config.minSpawnRate,
            Math.min(this.config.maxSpawnRate, this.currentSpawnRate)
        );
    }

    applyPerformanceThrottling() {
        const avgFPS = this.getAveragePerformance();
        
        if (avgFPS < this.config.minFPS) {
            // Severe performance issues - reduce spawn rate significantly
            this.currentSpawnRate *= 0.3;
            this.stats.performanceThrottles++;
        } else if (avgFPS < this.config.targetFPS) {
            // Moderate performance issues - reduce spawn rate
            const throttleFactor = avgFPS / this.config.targetFPS;
            this.currentSpawnRate *= throttleFactor;
            this.stats.performanceThrottles++;
        }
    }

    calculateSpawnDelay() {
        if (this.currentSpawnRate <= 0) return 1000; // 1 second default
        
        const baseDelay = 1000 / this.currentSpawnRate; // Convert to milliseconds
        
        // Add jitter to prevent regular patterns
        const jitterAmount = baseDelay * this.config.spawnJitter;
        const jitter = (Math.random() - 0.5) * jitterAmount;
        
        return Math.max(50, baseDelay + jitter); // Minimum 50ms between spawns
    }

    // Performance tracking
    updatePerformanceTracking(performanceInfo) {
        const now = Date.now();
        
        this.performanceHistory.push({
            fps: performanceInfo.fps || 60,
            timestamp: now
        });
        
        // Keep only recent history (last 5 seconds)
        const cutoff = now - 5000;
        this.performanceHistory = this.performanceHistory.filter(entry => entry.timestamp > cutoff);
    }

    getAveragePerformance() {
        if (this.performanceHistory.length === 0) return 60; // Assume good performance
        
        const totalFPS = this.performanceHistory.reduce((sum, entry) => sum + entry.fps, 0);
        return totalFPS / this.performanceHistory.length;
    }

    // Statistics and monitoring
    updateStats() {
        if (this.stats.spawnRequests > 0) {
            this.stats.averageSpawnRate = this.stats.totalSpawned / (Date.now() - this.lastSpawnTime) * 1000;
        }
    }

    getStats() {
        return {
            ...this.stats,
            currentSpawnRate: this.currentSpawnRate,
            currentDensity: this.characterPool.getActiveCharacterCount(),
            targetDensity: this.config.targetDensity,
            densityRatio: this.characterPool.getActiveCharacterCount() / this.config.targetDensity,
            performanceData: {
                averageFPS: this.getAveragePerformance(),
                performanceHistory: this.performanceHistory.length
            },
            nextSpawnIn: Math.max(0, this.nextSpawnDelay - this.spawnAccumulator),
            burstMode: {
                enabled: this.config.burstMode,
                active: this.inBurstMode,
                progress: this.config.burstMode ? this.burstCharactersSpawned / this.config.burstSize : 0
            }
        };
    }

    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('SpawnController configuration updated');
    }

    getConfig() {
        return { ...this.config };
    }

    // Control methods
    pause() {
        this.currentSpawnRate = 0;
    }

    resume() {
        this.currentSpawnRate = this.config.baseSpawnRate;
    }

    enableBurstMode(burstSize = 10, burstInterval = 2000) {
        this.config.burstMode = true;
        this.config.burstSize = burstSize;
        this.config.burstInterval = burstInterval;
        this.inBurstMode = false;
    }

    disableBurstMode() {
        this.config.burstMode = false;
        this.inBurstMode = false;
    }

    // Manual spawn triggers
    triggerBurst(scene, size = null) {
        const burstSize = size || this.config.burstSize;
        
        for (let i = 0; i < burstSize; i++) {
            this.attemptSpawn(scene);
        }
        
        console.log(`Manual burst triggered: ${burstSize} characters`);
    }

    dispose() {
        this.performanceHistory.length = 0;
        console.log('SpawnController disposed');
    }
}