import { CharacterMaterial } from './characterMaterial.js';
import { CharacterShaderMaterial } from './characterShaderMaterial.js';

export class MaterialVariantFactory {
    constructor() {
        this.presets = new Map();
        this.useShaderMaterials = true; // Enable shader materials by default
        this.initializePresets();
    }

    initializePresets() {
        // Foreground characters - bright and prominent
        this.presets.set('foreground', {
            color: 0x00ff00,
            emissive: 0x00ff00,
            emissiveIntensity: 1.0,
            opacity: 1.0,
            transparent: true,
            wireframe: false,
            matrixIntensity: 1.0,
            fadeDistance: 150,
            nearDistance: 5
        });

        // Background characters - dimmer, more subtle
        this.presets.set('background', {
            color: 0x006600,
            emissive: 0x001100,
            emissiveIntensity: 0.2,
            opacity: 0.7,
            transparent: true,
            wireframe: false,
            matrixIntensity: 0.5,
            fadeDistance: 80,
            nearDistance: 15
        });

        // Rain characters - the falling matrix effect
        this.presets.set('rain', {
            color: 0x00cc00,
            emissive: 0x00cc00,
            emissiveIntensity: 0.8,
            opacity: 0.9,
            transparent: true,
            wireframe: false,
            matrixIntensity: 0.8,
            fadeDistance: 100,
            nearDistance: 10
        });

        // Highlighted characters - special emphasis
        this.presets.set('highlight', {
            color: 0x00ffaa,
            emissive: 0x00ffaa,
            emissiveIntensity: 1.2,
            opacity: 1.0,
            transparent: true,
            wireframe: false,
            matrixIntensity: 1.2,
            fadeDistance: 200,
            nearDistance: 3
        });

        // Wireframe variant - structural elements
        this.presets.set('wireframe', {
            color: 0x00ff00,
            emissive: 0x00ff00,
            emissiveIntensity: 0.6,
            opacity: 0.8,
            transparent: true,
            wireframe: true,
            matrixIntensity: 0.6,
            fadeDistance: 120,
            nearDistance: 8
        });

        // Fading characters - transitioning out
        this.presets.set('fading', {
            color: 0x004400,
            emissive: 0x001100,
            emissiveIntensity: 0.1,
            opacity: 0.3,
            transparent: true,
            wireframe: false,
            matrixIntensity: 0.3,
            fadeDistance: 60,
            nearDistance: 20
        });

        // Lead character - the bright head of matrix rain
        this.presets.set('lead', {
            color: 0xaaffaa,
            emissive: 0x557755,
            emissiveIntensity: 0.8,
            opacity: 1.0,
            transparent: true,
            wireframe: false,
            matrixIntensity: 1.5,
            fadeDistance: 250,
            nearDistance: 2
        });

        // Deep background - very subtle
        this.presets.set('deep', {
            color: 0x002200,
            emissive: 0x000800,
            emissiveIntensity: 0.05,
            opacity: 0.4,
            transparent: true,
            wireframe: false,
            matrixIntensity: 0.2,
            fadeDistance: 50,
            nearDistance: 25
        });

        console.log(`Material presets initialized: ${Array.from(this.presets.keys()).join(', ')}`);
    }

    createMaterial(variantName = 'foreground', customOptions = {}) {
        try {
            const preset = this.presets.get(variantName);
            
            if (!preset) {
                console.warn(`Material variant "${variantName}" not found, using foreground`);
                return this.createMaterial('foreground', customOptions);
            }

            // Merge preset with custom options
            const finalOptions = { ...preset, ...customOptions };
            
            // Create shader material or fallback to basic material
            let material;
            if (this.useShaderMaterials) {
                try {
                    material = new CharacterShaderMaterial(finalOptions);
                    console.log(`Created shader material for variant: ${variantName}`);
                } catch (shaderError) {
                    console.warn('Shader material failed, falling back to basic material:', shaderError);
                    material = new CharacterMaterial(finalOptions);
                }
            } else {
                material = new CharacterMaterial(finalOptions);
            }
            
            // Tag the material with variant info
            const threeMaterial = material.getMaterial ? material.getMaterial() : material.material;
            if (threeMaterial) {
                threeMaterial.userData.variant = variantName;
                threeMaterial.userData.preset = preset;
                threeMaterial.userData.isShaderMaterial = this.useShaderMaterials;
            }

            return material;
        } catch (error) {
            console.error(`Failed to create material variant "${variantName}":`, error);
            // Fallback to basic material
            return new CharacterMaterial(); 
        }
    }

    // Create materials for different character states
    createRainDropMaterial(position = 0, rainLength = 10) {
        // Position 0 = lead character, higher positions = trailing
        const fadeAmount = Math.min(position / rainLength, 1.0);
        
        if (position === 0) {
            // Lead character - brightest
            return this.createMaterial('lead');
        } else if (position < 3) {
            // Near lead - bright
            return this.createMaterial('highlight', {
                opacity: 1.0 - (fadeAmount * 0.3),
                emissiveIntensity: 0.6 - (fadeAmount * 0.2)
            });
        } else if (position < 6) {
            // Middle - normal
            return this.createMaterial('rain', {
                opacity: 0.9 - (fadeAmount * 0.4),
                emissiveIntensity: 0.4 - (fadeAmount * 0.2)
            });
        } else {
            // Tail - fading
            return this.createMaterial('fading', {
                opacity: 0.6 - (fadeAmount * 0.4),
                emissiveIntensity: 0.2 - (fadeAmount * 0.15)
            });
        }
    }

    createLayeredMaterial(layer = 0) {
        // Layer 0 = foreground, higher layers = background
        const layerConfigs = ['foreground', 'rain', 'background', 'deep'];
        const configIndex = Math.min(layer, layerConfigs.length - 1);
        return this.createMaterial(layerConfigs[configIndex]);
    }

    createRandomVariant() {
        const variants = Array.from(this.presets.keys());
        const randomVariant = variants[Math.floor(Math.random() * variants.length)];
        return this.createMaterial(randomVariant);
    }

    // Dynamic material adjustment
    adjustMaterialForDistance(material, distance) {
        if (material && material.updateDistanceEffect) {
            material.updateDistanceEffect(distance);
        }
    }

    adjustMaterialForSpeed(material, speed) {
        if (!material || !material.getMaterial()) return;
        
        // Faster moving characters get more intensity
        const speedFactor = Math.min(speed / 10, 2.0); // Normalize speed
        const baseMaterial = material.getMaterial();
        
        if (baseMaterial.userData.preset) {
            const preset = baseMaterial.userData.preset;
            const newIntensity = preset.emissiveIntensity * speedFactor;
            material.setEmissiveIntensity(newIntensity);
        }
    }

    // Shader material controls
    enableShaderMaterials(enabled = true) {
        this.useShaderMaterials = enabled;
        console.log(`Shader materials ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    isUsingShaderMaterials() {
        return this.useShaderMaterials;
    }

    // Preset management
    addPreset(name, config) {
        this.presets.set(name, { ...config });
        console.log(`Added material preset: ${name}`);
    }

    getPreset(name) {
        return this.presets.get(name);
    }

    getPresetNames() {
        return Array.from(this.presets.keys());
    }

    removePreset(name) {
        if (this.presets.has(name)) {
            this.presets.delete(name);
            console.log(`Removed material preset: ${name}`);
            return true;
        }
        return false;
    }

    // Batch material creation
    createMaterialSet(characterTypes) {
        const materialSet = new Map();
        
        for (const [key, variantName] of Object.entries(characterTypes)) {
            materialSet.set(key, this.createMaterial(variantName));
        }
        
        return materialSet;
    }

    // Material comparison and validation
    validateVariant(variantName) {
        return this.presets.has(variantName);
    }

    getVariantInfo(variantName) {
        const preset = this.presets.get(variantName);
        if (!preset) return null;
        
        return {
            name: variantName,
            config: { ...preset },
            suitable_for: this.getSuitableUseCase(variantName)
        };
    }

    getSuitableUseCase(variantName) {
        const useCases = {
            foreground: 'Main characters, user focus elements',
            background: 'Ambient characters, depth elements',
            rain: 'Matrix rain effect, falling characters',
            highlight: 'Special emphasis, important characters',
            wireframe: 'Structural elements, debug visualization',
            fading: 'Transitioning characters, disappearing elements',
            lead: 'Rain head characters, bright focal points',
            deep: 'Far background, subtle atmosphere'
        };
        
        return useCases[variantName] || 'General purpose';
    }

    // Performance utilities
    getPresetStats() {
        const stats = {
            totalPresets: this.presets.size,
            variants: {},
            performance: {
                transparent: 0,
                wireframe: 0,
                emissive: 0
            }
        };

        for (const [name, config] of this.presets) {
            stats.variants[name] = {
                transparent: config.transparent,
                wireframe: config.wireframe,
                hasEmissive: config.emissiveIntensity > 0,
                opacity: config.opacity
            };

            if (config.transparent) stats.performance.transparent++;
            if (config.wireframe) stats.performance.wireframe++;
            if (config.emissiveIntensity > 0) stats.performance.emissive++;
        }

        return stats;
    }

    dispose() {
        this.presets.clear();
        console.log('MaterialVariantFactory disposed');
    }
}