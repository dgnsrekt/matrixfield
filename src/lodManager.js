import * as THREE from 'three';

export class LODManager {
    constructor(camera) {
        this.camera = camera;
        
        // LOD configuration
        this.config = {
            enabled: true,
            levels: [
                {
                    name: 'ultra',
                    distance: 15,
                    size: 1.0,
                    curveSegments: 8,
                    bevelEnabled: true,
                    detail: 1.0
                },
                {
                    name: 'high',
                    distance: 30,
                    size: 1.0,
                    curveSegments: 4,
                    bevelEnabled: false,
                    detail: 0.8
                },
                {
                    name: 'medium', 
                    distance: 50,
                    size: 0.9,
                    curveSegments: 2,
                    bevelEnabled: false,
                    detail: 0.6
                },
                {
                    name: 'low',
                    distance: 75,
                    size: 0.8,
                    curveSegments: 1,
                    bevelEnabled: false,
                    detail: 0.4
                },
                {
                    name: 'minimal',
                    distance: Infinity,
                    size: 0.6,
                    curveSegments: 1,
                    bevelEnabled: false,
                    detail: 0.2
                }
            ],
            transitionZone: 3.0, // Distance for smooth transitions
            updateFrequency: 60 // Update LOD every N frames
        };
        
        // LOD state
        this.frameCounter = 0;
        this.lodCache = new Map(); // Character ID -> current LOD level
        this.distanceCache = new Map(); // Character ID -> distance
        this.transitionCache = new Map(); // Character ID -> transition state
        
        // Performance tracking
        this.stats = {
            totalCharacters: 0,
            lodCounts: {
                ultra: 0,
                high: 0,
                medium: 0,
                low: 0,
                minimal: 0
            },
            transitionsThisFrame: 0,
            cullCount: 0,
            avgDistance: 0,
            performanceGain: 0
        };
        
        // Geometry cache for different LOD levels
        this.geometryCache = new Map(); // key: character + LOD level
        
        console.log('LODManager initialized with', this.config.levels.length, 'LOD levels');
    }
    
    // Determine LOD level for a character based on distance
    calculateLODLevel(character, position) {
        if (!this.config.enabled) {
            return this.config.levels[0]; // Return highest quality
        }
        
        const distance = this.camera.position.distanceTo(position);
        
        // Find appropriate LOD level
        for (let i = 0; i < this.config.levels.length; i++) {
            const level = this.config.levels[i];
            if (distance <= level.distance) {
                return { ...level, levelIndex: i, distance };
            }
        }
        
        // Return lowest quality if beyond all distances
        const lastLevel = this.config.levels[this.config.levels.length - 1];
        return { ...lastLevel, levelIndex: this.config.levels.length - 1, distance };
    }
    
    // Get LOD geometry for a character with caching
    getLODGeometry(character, lodLevel, geometryCreator) {
        const cacheKey = `${character}_${lodLevel.name}`;
        
        if (this.geometryCache.has(cacheKey)) {
            return this.geometryCache.get(cacheKey).clone();
        }
        
        // Create geometry with LOD-specific parameters
        const lodConfig = {
            size: lodLevel.size,
            curveSegments: lodLevel.curveSegments,
            bevelEnabled: lodLevel.bevelEnabled,
            height: 0.2 * lodLevel.detail,
            bevelThickness: lodLevel.bevelEnabled ? 0.02 * lodLevel.detail : 0,
            bevelSize: lodLevel.bevelEnabled ? 0.01 * lodLevel.detail : 0
        };
        
        const geometry = geometryCreator(character, lodConfig);
        if (geometry) {
            this.geometryCache.set(cacheKey, geometry);
            return geometry.clone();
        }
        
        return null;
    }
    
    // Update LOD for all characters
    updateLOD(characters, geometryCreator) {
        if (!this.config.enabled) return;
        
        this.frameCounter++;
        
        // Only update LOD every N frames for performance
        if (this.frameCounter % this.config.updateFrequency !== 0) return;
        
        this.resetStats();
        let totalDistance = 0;
        let validCharacters = 0;
        
        for (const characterData of characters) {
            if (!characterData.mesh || !characterData.mesh.visible) continue;
            
            const position = characterData.mesh.position;
            const characterId = characterData.id || characterData.mesh.uuid;
            
            // Calculate new LOD level
            const newLOD = this.calculateLODLevel(characterData.character, position);
            const currentLOD = this.lodCache.get(characterId);
            
            totalDistance += newLOD.distance;
            validCharacters++;
            
            // Update statistics
            this.stats.lodCounts[newLOD.name]++;
            this.distanceCache.set(characterId, newLOD.distance);
            
            // Check if LOD level has changed
            if (!currentLOD || currentLOD.levelIndex !== newLOD.levelIndex) {
                this.transitionLOD(characterData, currentLOD, newLOD, geometryCreator);
                this.lodCache.set(characterId, newLOD);
                this.stats.transitionsThisFrame++;
            }
        }
        
        // Update average distance
        this.stats.totalCharacters = validCharacters;
        this.stats.avgDistance = validCharacters > 0 ? totalDistance / validCharacters : 0;
        
        // Calculate performance gain estimate
        this.calculatePerformanceGain();
    }
    
    // Transition character to new LOD level
    transitionLOD(characterData, oldLOD, newLOD, geometryCreator) {
        if (!characterData.mesh) return;
        
        // Get new geometry for the LOD level
        const newGeometry = this.getLODGeometry(
            characterData.character, 
            newLOD, 
            geometryCreator
        );
        
        if (newGeometry) {
            // Dispose old geometry
            if (characterData.mesh.geometry) {
                characterData.mesh.geometry.dispose();
            }
            
            // Apply new geometry
            characterData.mesh.geometry = newGeometry;
            
            // Scale the mesh based on LOD
            const scale = newLOD.size;
            characterData.mesh.scale.setScalar(scale);
            
            // Update material opacity for smooth transitions
            if (characterData.mesh.material && newLOD.detail < 1.0) {
                const material = characterData.mesh.material;
                if (material.opacity !== undefined) {
                    material.opacity = Math.max(0.3, newLOD.detail);
                    material.transparent = material.opacity < 1.0;
                }
            }
        }
    }
    
    // Check if character should be culled based on distance
    shouldCullCharacter(position, maxDistance = null) {
        if (!maxDistance) {
            maxDistance = this.config.levels[this.config.levels.length - 1].distance;
        }
        
        const distance = this.camera.position.distanceTo(position);
        const shouldCull = distance > maxDistance * 1.2; // Add margin
        
        if (shouldCull) {
            this.stats.cullCount++;
        }
        
        return shouldCull;
    }
    
    // Calculate performance gain from LOD system
    calculatePerformanceGain() {
        let totalComplexity = 0;
        let lodComplexity = 0;
        
        // Estimate complexity reduction
        for (const [levelName, count] of Object.entries(this.stats.lodCounts)) {
            const level = this.config.levels.find(l => l.name === levelName);
            if (level) {
                const baseComplexity = count * 1.0; // Baseline complexity
                const actualComplexity = count * level.detail;
                
                totalComplexity += baseComplexity;
                lodComplexity += actualComplexity;
            }
        }
        
        this.stats.performanceGain = totalComplexity > 0 
            ? ((totalComplexity - lodComplexity) / totalComplexity) * 100 
            : 0;
    }
    
    // Reset frame statistics
    resetStats() {
        this.stats.totalCharacters = 0;
        this.stats.transitionsThisFrame = 0;
        this.stats.cullCount = 0;
        this.stats.lodCounts = {
            ultra: 0,
            high: 0,
            medium: 0,
            low: 0,
            minimal: 0
        };
    }
    
    // Update LOD configuration
    updateConfig(newConfig) {
        this.config = {
            ...this.config,
            ...newConfig
        };
        
        // Clear caches when config changes
        this.clearCaches();
        
        console.log('LOD configuration updated:', this.config);
    }
    
    // Enable/disable LOD system
    setEnabled(enabled) {
        this.config.enabled = enabled;
        if (!enabled) {
            this.clearCaches();
        }
        console.log(`LOD system ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Clear all caches
    clearCaches() {
        // Dispose cached geometries
        for (const geometry of this.geometryCache.values()) {
            if (geometry && geometry.dispose) {
                geometry.dispose();
            }
        }
        
        this.geometryCache.clear();
        this.lodCache.clear();
        this.distanceCache.clear();
        this.transitionCache.clear();
        
        console.log('LOD caches cleared');
    }
    
    // Get performance statistics
    getStats() {
        return {
            ...this.stats,
            cacheSize: this.geometryCache.size,
            enabled: this.config.enabled,
            levels: this.config.levels.length
        };
    }
    
    // Get current LOD distribution
    getLODDistribution() {
        const total = this.stats.totalCharacters;
        if (total === 0) return {};
        
        const distribution = {};
        for (const [level, count] of Object.entries(this.stats.lodCounts)) {
            distribution[level] = {
                count,
                percentage: ((count / total) * 100).toFixed(1)
            };
        }
        
        return distribution;
    }
    
    // Dispose LOD manager
    dispose() {
        this.clearCaches();
        console.log('LODManager disposed');
    }
}