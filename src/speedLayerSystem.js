import * as THREE from 'three';

export class SpeedLayerSystem {
    constructor(options = {}) {
        this.config = {
            // Layer definitions
            layers: {
                'far_background': {
                    speedMultiplier: 0.2,
                    zRange: { min: -150, max: -100 },
                    materialVariant: 'deep',
                    density: 0.3,
                    priority: 1
                },
                'background': {
                    speedMultiplier: 0.5,
                    zRange: { min: -100, max: -60 },
                    materialVariant: 'background',
                    density: 0.6,
                    priority: 2
                },
                'middle': {
                    speedMultiplier: 1.0,
                    zRange: { min: -60, max: -30 },
                    materialVariant: 'rain',
                    density: 1.0,
                    priority: 3
                },
                'foreground': {
                    speedMultiplier: 2.0,
                    zRange: { min: -30, max: -10 },
                    materialVariant: 'foreground',
                    density: 0.8,
                    priority: 4
                },
                'near_foreground': {
                    speedMultiplier: 3.5,
                    zRange: { min: -10, max: 10 },
                    materialVariant: 'highlight',
                    density: 0.4,
                    priority: 5
                }
            },
            
            // Layer transition settings
            enableSmoothTransitions: true,
            transitionZoneSize: 5, // Units of smooth transition between layers
            
            // Speed variation within layers
            intraLayerVariation: 0.2, // ±20% speed variation within each layer
            
            // Dynamic layer adjustment
            enableDynamicAdjustment: true,
            performanceBasedScaling: true,
            
            // Layer distribution
            layerDistribution: {
                'far_background': 0.15,
                'background': 0.25,
                'middle': 0.35,
                'foreground': 0.20,
                'near_foreground': 0.05
            },
            
            ...options
        };
        
        // Layer state tracking
        this.layerStats = new Map();
        this.characterLayers = new Map(); // characterId -> layerName
        
        // Initialize layer stats
        for (const layerName of Object.keys(this.config.layers)) {
            this.layerStats.set(layerName, {
                activeCharacters: 0,
                totalSpawned: 0,
                averageSpeed: 0,
                utilization: 0
            });
        }
        
        // System statistics
        this.stats = {
            totalCharacters: 0,
            layerTransitions: 0,
            speedAdjustments: 0,
            performanceAdjustments: 0
        };
        
        console.log('SpeedLayerSystem initialized with layers:', Object.keys(this.config.layers));
    }
    
    // Determine appropriate layer for character based on position
    determineLayerByPosition(position) {
        const z = position.z;
        
        for (const [layerName, layerConfig] of Object.entries(this.config.layers)) {
            if (z >= layerConfig.zRange.min && z <= layerConfig.zRange.max) {
                return layerName;
            }
        }
        
        // Default to middle layer if no match
        console.warn(`No layer found for z position ${z}, defaulting to middle`);
        return 'middle';
    }
    
    // Determine layer based on character properties and spawn configuration
    determineLayerBySpawnConfig(spawnConfig = {}) {
        // If layer explicitly specified
        if (spawnConfig.speedLayer && this.config.layers[spawnConfig.speedLayer]) {
            return spawnConfig.speedLayer;
        }
        
        // Weighted random selection based on distribution
        if (spawnConfig.useDistribution !== false) {
            return this.selectLayerByDistribution();
        }
        
        // Position-based selection
        if (spawnConfig.position) {
            return this.determineLayerByPosition(spawnConfig.position);
        }
        
        // Default to middle layer
        return 'middle';
    }
    
    // Select layer based on configured distribution weights
    selectLayerByDistribution() {
        const distribution = this.config.layerDistribution;
        const totalWeight = Object.values(distribution).reduce((sum, weight) => sum + weight, 0);
        let random = Math.random() * totalWeight;
        
        for (const [layerName, weight] of Object.entries(distribution)) {
            random -= weight;
            if (random <= 0) {
                return layerName;
            }
        }
        
        return 'middle'; // Fallback
    }
    
    // Assign character to a layer
    assignCharacterToLayer(character, layerName = null, spawnConfig = {}) {
        if (!character || !character.mesh) {
            console.warn('Invalid character for layer assignment');
            return null;
        }
        
        // Determine layer if not specified
        if (!layerName) {
            layerName = this.determineLayerBySpawnConfig(spawnConfig);
        }
        
        // Validate layer exists
        if (!this.config.layers[layerName]) {
            console.warn(`Invalid layer: ${layerName}, using middle`);
            layerName = 'middle';
        }
        
        const characterId = character.mesh.uuid;
        
        // Remove from previous layer if exists
        this.removeCharacterFromLayer(character);
        
        // Assign to new layer
        this.characterLayers.set(characterId, layerName);
        
        // Update layer stats
        const layerStat = this.layerStats.get(layerName);
        if (layerStat) {
            layerStat.activeCharacters++;
            layerStat.totalSpawned++;
        }
        
        this.stats.totalCharacters++;
        
        console.log(`Character assigned to layer: ${layerName}`);
        return layerName;
    }
    
    // Remove character from its current layer
    removeCharacterFromLayer(character) {
        if (!character || !character.mesh) return false;
        
        const characterId = character.mesh.uuid;
        const currentLayer = this.characterLayers.get(characterId);
        
        if (currentLayer) {
            // Update layer stats
            const layerStat = this.layerStats.get(currentLayer);
            if (layerStat && layerStat.activeCharacters > 0) {
                layerStat.activeCharacters--;
            }
            
            this.characterLayers.delete(characterId);
            this.stats.totalCharacters = Math.max(0, this.stats.totalCharacters - 1);
            return true;
        }
        
        return false;
    }
    
    // Get character's current layer
    getCharacterLayer(character) {
        if (!character || !character.mesh) return null;
        return this.characterLayers.get(character.mesh.uuid) || null;
    }
    
    // Get layer configuration
    getLayerConfig(layerName) {
        return this.config.layers[layerName] || null;
    }
    
    // Calculate speed for character based on its layer
    calculateLayerSpeed(character, baseSpeed) {
        const layerName = this.getCharacterLayer(character);
        if (!layerName) return baseSpeed;
        
        const layerConfig = this.getLayerConfig(layerName);
        if (!layerConfig) return baseSpeed;
        
        // Apply layer speed multiplier
        let layerSpeed = baseSpeed * layerConfig.speedMultiplier;
        
        // Add intra-layer variation
        const variation = (Math.random() - 0.5) * 2 * this.config.intraLayerVariation;
        layerSpeed *= (1 + variation);
        
        // Apply smooth transitions if enabled
        if (this.config.enableSmoothTransitions && character.position) {
            layerSpeed = this.applyTransitionSmoothing(character, layerSpeed, layerConfig);
        }
        
        return Math.max(0.1, layerSpeed); // Ensure minimum speed
    }
    
    // Apply smooth speed transitions between layers
    applyTransitionSmoothing(character, layerSpeed, layerConfig) {
        const z = character.position.z;
        const { zRange } = layerConfig;
        const transitionZone = this.config.transitionZoneSize;
        
        // Check if character is in transition zone at layer boundaries
        const distanceFromMinBoundary = Math.abs(z - zRange.min);
        const distanceFromMaxBoundary = Math.abs(z - zRange.max);
        const minDistance = Math.min(distanceFromMinBoundary, distanceFromMaxBoundary);
        
        if (minDistance < transitionZone) {
            // Find neighboring layer for smooth transition
            const neighborLayer = this.findNeighboringLayer(character.position, layerConfig);
            
            if (neighborLayer) {
                const neighborSpeed = layerSpeed * neighborLayer.speedMultiplier / layerConfig.speedMultiplier;
                
                // Interpolate between current and neighbor speed
                const transitionFactor = minDistance / transitionZone;
                layerSpeed = layerSpeed * transitionFactor + neighborSpeed * (1 - transitionFactor);
            }
        }
        
        return layerSpeed;
    }
    
    // Find neighboring layer for smooth transitions
    findNeighboringLayer(position, currentLayerConfig) {
        const z = position.z;
        
        // Find closest layer boundary
        const distanceToMin = Math.abs(z - currentLayerConfig.zRange.min);
        const distanceToMax = Math.abs(z - currentLayerConfig.zRange.max);
        
        const targetZ = distanceToMin < distanceToMax ? 
            currentLayerConfig.zRange.min - 1 : 
            currentLayerConfig.zRange.max + 1;
        
        // Find layer that contains the target position
        for (const [layerName, layerConfig] of Object.entries(this.config.layers)) {
            if (targetZ >= layerConfig.zRange.min && targetZ <= layerConfig.zRange.max) {
                return layerConfig;
            }
        }
        
        return null;
    }
    
    // Get material variant for character based on its layer
    getLayerMaterialVariant(character) {
        const layerName = this.getCharacterLayer(character);
        if (!layerName) return 'rain'; // Default variant
        
        const layerConfig = this.getLayerConfig(layerName);
        return layerConfig ? layerConfig.materialVariant : 'rain';
    }
    
    // Update character layer based on its current position
    updateCharacterLayer(character) {
        if (!character || !character.position) return false;
        
        const currentLayer = this.getCharacterLayer(character);
        const correctLayer = this.determineLayerByPosition(character.position);
        
        if (currentLayer !== correctLayer) {
            this.assignCharacterToLayer(character, correctLayer);
            this.stats.layerTransitions++;
            return true;
        }
        
        return false;
    }
    
    // Perform dynamic layer adjustments based on performance
    performDynamicLayerAdjustment(performanceInfo) {
        if (!this.config.enableDynamicAdjustment) return;
        
        const fps = performanceInfo.fps || 60;
        const targetFPS = performanceInfo.targetFPS || 60;
        const performanceRatio = fps / targetFPS;
        
        // Adjust layer densities based on performance
        if (performanceRatio < 0.8) { // Performance is low
            this.reduceLayerDensities(0.8);
            this.stats.performanceAdjustments++;
        } else if (performanceRatio > 1.1) { // Performance is good
            this.increaseLayerDensities(1.1);
        }
    }
    
    // Reduce layer densities to improve performance
    reduceLayerDensities(factor) {
        for (const [layerName, distribution] of Object.entries(this.config.layerDistribution)) {
            this.config.layerDistribution[layerName] = distribution * factor;
        }
        console.log('Layer densities reduced for performance');
    }
    
    // Increase layer densities when performance allows
    increaseLayerDensities(factor) {
        const maxFactor = 1.05; // Conservative increase
        const actualFactor = Math.min(factor, maxFactor);
        
        for (const [layerName, distribution] of Object.entries(this.config.layerDistribution)) {
            this.config.layerDistribution[layerName] = distribution * actualFactor;
        }
    }
    
    // Get comprehensive layer statistics
    getLayerStats() {
        const stats = {
            layers: {},
            totals: {
                activeCharacters: 0,
                totalSpawned: 0
            },
            distribution: { ...this.config.layerDistribution },
            system: { ...this.stats }
        };
        
        for (const [layerName, layerStat] of this.layerStats) {
            stats.layers[layerName] = { ...layerStat };
            stats.totals.activeCharacters += layerStat.activeCharacters;
            stats.totals.totalSpawned += layerStat.totalSpawned;
        }
        
        return stats;
    }
    
    // Get layer utilization information
    getLayerUtilization() {
        const utilization = {};
        const totalCharacters = this.stats.totalCharacters;
        
        for (const [layerName, layerStat] of this.layerStats) {
            const expectedCount = totalCharacters * (this.config.layerDistribution[layerName] || 0);
            utilization[layerName] = {
                actual: layerStat.activeCharacters,
                expected: expectedCount,
                ratio: expectedCount > 0 ? layerStat.activeCharacters / expectedCount : 0,
                distribution: this.config.layerDistribution[layerName] || 0
            };
        }
        
        return utilization;
    }
    
    // Get characters in specific layer
    getCharactersInLayer(layerName) {
        const characters = [];
        
        for (const [characterId, charLayerName] of this.characterLayers) {
            if (charLayerName === layerName) {
                characters.push(characterId);
            }
        }
        
        return characters;
    }
    
    // Configuration management
    updateLayerConfig(layerName, newConfig) {
        if (!this.config.layers[layerName]) {
            console.warn(`Layer ${layerName} does not exist`);
            return false;
        }
        
        this.config.layers[layerName] = { ...this.config.layers[layerName], ...newConfig };
        console.log(`Layer ${layerName} configuration updated`);
        return true;
    }
    
    addLayer(layerName, layerConfig) {
        if (this.config.layers[layerName]) {
            console.warn(`Layer ${layerName} already exists`);
            return false;
        }
        
        this.config.layers[layerName] = layerConfig;
        this.layerStats.set(layerName, {
            activeCharacters: 0,
            totalSpawned: 0,
            averageSpeed: 0,
            utilization: 0
        });
        
        console.log(`Layer ${layerName} added`);
        return true;
    }
    
    removeLayer(layerName) {
        if (!this.config.layers[layerName]) {
            console.warn(`Layer ${layerName} does not exist`);
            return false;
        }
        
        // Move characters from this layer to middle layer
        const charactersInLayer = this.getCharactersInLayer(layerName);
        // Note: In practice, you'd need to update actual character objects
        
        delete this.config.layers[layerName];
        this.layerStats.delete(layerName);
        delete this.config.layerDistribution[layerName];
        
        console.log(`Layer ${layerName} removed`);
        return true;
    }
    
    // Validation and debugging
    validateLayerConfiguration() {
        const issues = [];
        
        // Check for overlapping z-ranges
        const layers = Object.entries(this.config.layers);
        for (let i = 0; i < layers.length; i++) {
            for (let j = i + 1; j < layers.length; j++) {
                const [name1, config1] = layers[i];
                const [name2, config2] = layers[j];
                
                if (this.rangesOverlap(config1.zRange, config2.zRange)) {
                    issues.push(`Layers ${name1} and ${name2} have overlapping z-ranges`);
                }
            }
        }
        
        // Check distribution weights sum
        const distributionSum = Object.values(this.config.layerDistribution).reduce((sum, weight) => sum + weight, 0);
        if (Math.abs(distributionSum - 1.0) > 0.01) {
            issues.push(`Layer distribution weights sum to ${distributionSum}, should be 1.0`);
        }
        
        return {
            isValid: issues.length === 0,
            issues: issues
        };
    }
    
    rangesOverlap(range1, range2) {
        return range1.max >= range2.min && range2.max >= range1.min;
    }
    
    // Debug information
    logLayerStatus() {
        console.log('=== SpeedLayerSystem Status ===');
        console.log('Layer Stats:', this.getLayerStats());
        console.log('Layer Utilization:', this.getLayerUtilization());
        console.log('Validation:', this.validateLayerConfiguration());
    }
    
    // Cleanup
    dispose() {
        this.characterLayers.clear();
        this.layerStats.clear();
        this.stats = {
            totalCharacters: 0,
            layerTransitions: 0,
            speedAdjustments: 0,
            performanceAdjustments: 0
        };
        
        console.log('SpeedLayerSystem disposed');
    }
}