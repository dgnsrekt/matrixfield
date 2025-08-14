import * as THREE from 'three';
import { CharacterPool } from './characterPool.js';
import { SpawnController } from './spawnController.js';

export class MatrixRainSystem {
    constructor(characterSystem, materialManager, options = {}) {
        this.characterSystem = characterSystem;
        this.materialManager = materialManager;
        
        // System configuration
        this.config = {
            // Pool settings
            poolSize: 300,
            maxActiveCharacters: 200,
            
            // Spawn settings
            spawnRate: 8, // characters per second
            targetDensity: 150,
            
            // Movement settings
            velocity: {
                zMin: 12,  // Forward movement toward camera
                zMax: 20,
                yMin: -3,  // Downward drift
                yMax: 0,
                xMin: -0.5, // Minimal horizontal drift
                xMax: 0.5
            },
            
            // Spawn area
            spawnArea: {
                xMin: -25,
                xMax: 25,
                yMin: -20,
                yMax: 20,
                zPosition: -80 // Far back
            },
            
            // Performance
            enablePerformanceMonitoring: true,
            targetFPS: 55,
            
            ...options
        };
        
        // System components
        this.characterPool = null;
        this.spawnController = null;
        this.isInitialized = false;
        this.isActive = false;
        
        // Performance tracking
        this.performanceTracker = {
            frameCount: 0,
            lastFPSCheck: Date.now(),
            currentFPS: 60,
            averageFPS: 60,
            fpsHistory: []
        };
        
        // Statistics
        this.stats = {
            totalCharactersSpawned: 0,
            totalCharactersDespawned: 0,
            currentActiveCharacters: 0,
            peakActiveCharacters: 0,
            systemUptime: 0,
            startTime: Date.now()
        };
        
        console.log('MatrixRainSystem created');
    }
    
    async initialize() {
        try {
            console.log('Initializing MatrixRainSystem...');
            
            // Ensure character system is ready
            if (!this.characterSystem.isReady()) {
                console.log('Waiting for character system to initialize...');
                await this.waitForCharacterSystem();
            }
            
            // Initialize character pool
            this.characterPool = new CharacterPool(this.characterSystem, this.materialManager, {
                initialPoolSize: this.config.poolSize,
                maxActiveCharacters: this.config.maxActiveCharacters,
                enableAutoGrowth: true,
                enableShrinking: true
            });
            
            // Initialize spawn controller
            this.spawnController = new SpawnController(this.characterPool, {
                baseSpawnRate: this.config.spawnRate,
                targetDensity: this.config.targetDensity,
                velocity: this.config.velocity,
                spawnArea: this.config.spawnArea,
                enablePerformanceThrottling: this.config.enablePerformanceMonitoring,
                targetFPS: this.config.targetFPS
            });
            
            this.isInitialized = true;
            this.stats.startTime = Date.now();
            
            console.log('MatrixRainSystem initialized successfully');
            console.log('System stats:', this.getSystemStats());
            
            return true;
        } catch (error) {
            console.error('Failed to initialize MatrixRainSystem:', error);
            return false;
        }
    }
    
    async waitForCharacterSystem() {
        return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
                if (this.characterSystem.isReady()) {
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 100);
        });
    }
    
    start() {
        if (!this.isInitialized) {
            console.warn('MatrixRainSystem not initialized');
            return false;
        }
        
        this.isActive = true;
        console.log('Matrix rain effect started');
        return true;
    }
    
    stop() {
        this.isActive = false;
        console.log('Matrix rain effect stopped');
    }
    
    pause() {
        if (this.spawnController) {
            this.spawnController.pause();
        }
        console.log('Matrix rain effect paused');
    }
    
    resume() {
        if (this.spawnController) {
            this.spawnController.resume();
        }
        console.log('Matrix rain effect resumed');
    }
    
    update(deltaTime, scene) {
        if (!this.isInitialized || !this.isActive) return;
        
        try {
            // Update performance tracking
            this.updatePerformanceTracking();
            
            // Update character pool (handles character movement and lifecycle)
            if (this.characterPool) {
                this.characterPool.update(deltaTime, scene);
            }
            
            // Update spawn controller (handles new character spawning)
            if (this.spawnController) {
                const performanceInfo = {
                    fps: this.performanceTracker.currentFPS
                };
                this.spawnController.update(deltaTime, scene, performanceInfo);
            }
            
            // Update system statistics
            this.updateSystemStats();
            
        } catch (error) {
            console.error('MatrixRainSystem update failed:', error);
        }
    }
    
    updatePerformanceTracking() {
        if (!this.config.enablePerformanceMonitoring) return;
        
        this.performanceTracker.frameCount++;
        const now = Date.now();
        const elapsed = now - this.performanceTracker.lastFPSCheck;
        
        // Calculate FPS every second
        if (elapsed >= 1000) {
            this.performanceTracker.currentFPS = (this.performanceTracker.frameCount * 1000) / elapsed;
            this.performanceTracker.fpsHistory.push(this.performanceTracker.currentFPS);
            
            // Keep only recent history (last 10 seconds)
            if (this.performanceTracker.fpsHistory.length > 10) {
                this.performanceTracker.fpsHistory.shift();
            }
            
            // Calculate average FPS
            const totalFPS = this.performanceTracker.fpsHistory.reduce((sum, fps) => sum + fps, 0);
            this.performanceTracker.averageFPS = totalFPS / this.performanceTracker.fpsHistory.length;
            
            // Reset counters
            this.performanceTracker.frameCount = 0;
            this.performanceTracker.lastFPSCheck = now;
        }
    }
    
    updateSystemStats() {
        if (this.characterPool) {
            this.stats.currentActiveCharacters = this.characterPool.getActiveCharacterCount();
            this.stats.peakActiveCharacters = Math.max(
                this.stats.peakActiveCharacters, 
                this.stats.currentActiveCharacters
            );
        }
        
        this.stats.systemUptime = Date.now() - this.stats.startTime;
    }
    
    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        // Update child systems
        if (this.spawnController && newConfig.spawnRate) {
            this.spawnController.updateConfig({ baseSpawnRate: newConfig.spawnRate });
        }
        
        if (this.characterPool && newConfig.maxActiveCharacters) {
            this.characterPool.updateConfig({ maxActiveCharacters: newConfig.maxActiveCharacters });
        }
        
        console.log('MatrixRainSystem configuration updated');
    }
    
    // Control methods
    setSpawnRate(rate) {
        this.updateConfig({ spawnRate: rate });
    }
    
    setTargetDensity(density) {
        this.updateConfig({ targetDensity: density });
    }
    
    setBurstMode(enabled, burstSize = 15, interval = 3000) {
        if (this.spawnController) {
            if (enabled) {
                this.spawnController.enableBurstMode(burstSize, interval);
            } else {
                this.spawnController.disableBurstMode();
            }
        }
    }
    
    triggerManualBurst(size = 20) {
        if (this.spawnController && this.isActive) {
            // Get the current scene from the active characters
            const activeChars = this.characterPool.getActiveCharacters();
            if (activeChars.length > 0 && activeChars[0].mesh && activeChars[0].mesh.parent) {
                const scene = activeChars[0].mesh.parent;
                this.spawnController.triggerBurst(scene, size);
            }
        }
    }
    
    // Statistics and monitoring
    getSystemStats() {
        const poolStats = this.characterPool ? this.characterPool.getPoolStats() : null;
        const spawnStats = this.spawnController ? this.spawnController.getStats() : null;
        
        return {
            system: {
                ...this.stats,
                isInitialized: this.isInitialized,
                isActive: this.isActive,
                configuredSpawnRate: this.config.spawnRate,
                configuredTargetDensity: this.config.targetDensity
            },
            performance: {
                currentFPS: this.performanceTracker.currentFPS,
                averageFPS: this.performanceTracker.averageFPS,
                fpsHistory: [...this.performanceTracker.fpsHistory]
            },
            pool: poolStats,
            spawn: spawnStats
        };
    }
    
    // Get active characters for external systems (LOD, frustum culling, etc.)
    getActiveCharacters() {
        if (!this.characterPool) {
            return [];
        }
        return this.characterPool.getActiveCharacters();
    }
    
    getPerformanceInfo() {
        return {
            fps: this.performanceTracker.currentFPS,
            averageFPS: this.performanceTracker.averageFPS,
            systemHealth: this.getSystemHealth()
        };
    }
    
    getSystemHealth() {
        const fps = this.performanceTracker.currentFPS;
        const poolHealth = this.characterPool ? this.characterPool.getPoolHealth() : 'unknown';
        
        if (fps < 30) return 'critical';
        if (fps < 45 || poolHealth === 'critical') return 'warning';
        if (fps >= 55 && poolHealth === 'optimal') return 'excellent';
        return 'good';
    }
    
    // Debug and development utilities
    logStatus() {
        console.log('=== MatrixRainSystem Status ===');
        console.log('System:', {
            initialized: this.isInitialized,
            active: this.isActive,
            health: this.getSystemHealth()
        });
        
        if (this.characterPool) {
            console.log('Pool:', this.characterPool.getPoolStats());
        }
        
        if (this.spawnController) {
            console.log('Spawn:', this.spawnController.getStats());
        }
        
        console.log('Performance:', this.getPerformanceInfo());
    }
    
    // Cleanup and disposal
    despawnAllCharacters() {
        if (this.characterPool) {
            // Get scene from any active character
            const activeChars = this.characterPool.getActiveCharacters();
            const scene = activeChars.length > 0 && activeChars[0].mesh ? activeChars[0].mesh.parent : null;
            
            if (scene) {
                this.characterPool.despawnAll(scene);
                console.log('All Matrix characters despawned');
            }
        }
    }
    
    dispose() {
        try {
            console.log('Disposing MatrixRainSystem...');
            
            this.stop();
            
            // Dispose child systems
            if (this.characterPool) {
                this.characterPool.dispose();
                this.characterPool = null;
            }
            
            if (this.spawnController) {
                this.spawnController.dispose();
                this.spawnController = null;
            }
            
            // Clear tracking data
            this.performanceTracker.fpsHistory.length = 0;
            
            this.isInitialized = false;
            
            console.log('MatrixRainSystem disposed');
        } catch (error) {
            console.error('MatrixRainSystem disposal failed:', error);
        }
    }
}