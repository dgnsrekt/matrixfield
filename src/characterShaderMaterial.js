import * as THREE from 'three';

export class CharacterShaderMaterial {
    constructor(options = {}) {
        this.material = null;
        this.uniforms = {};
        
        this.config = {
            // Matrix green color
            color: 0x00ff00,
            emissive: 0x003300,
            emissiveIntensity: 0.3,
            
            // Material properties
            transparent: true,
            opacity: 1.0,
            side: THREE.DoubleSide,
            
            // Rendering properties
            depthWrite: true,
            depthTest: true,
            alphaTest: 0.01,
            
            // Distance-based effects
            enableDistanceEffects: true,
            brightnessRange: { min: 0.3, max: 2.0 },
            glowRange: { min: 0.1, max: 1.5 },
            maxDistance: 100.0,
            nearDistance: 5.0,
            
            // Color variation
            enableColorVariation: true,
            hueVariation: 0.1,  // ±10% hue variation
            saturationVariation: 0.2, // ±20% saturation variation
            
            // Animation
            enablePulse: false,
            pulseSpeed: 2.0,
            pulseIntensity: 0.3,
            
            // Performance
            enableLOD: true,
            lodDistance: 50.0,
            
            ...options
        };
        
        this.initializeUniforms();
        this.createShaderMaterial();
        this.originalValues = this.storeOriginalValues();
        
        // Animation state
        this.animationTime = 0;
        this.lastUpdateTime = performance.now();
    }
    
    initializeUniforms() {
        this.uniforms = {
            // Time for animations
            time: { value: 0.0 },
            
            // Camera position for distance calculations
            matrixCameraPosition: { value: new THREE.Vector3(0, 0, 0) },
            
            // Base material properties
            baseColor: { value: new THREE.Color(this.config.color) },
            emissiveColor: { value: new THREE.Color(this.config.emissive) },
            emissiveIntensity: { value: this.config.emissiveIntensity },
            opacity: { value: this.config.opacity },
            
            // Distance effect parameters
            enableDistanceEffects: { value: this.config.enableDistanceEffects ? 1.0 : 0.0 },
            brightnessMin: { value: this.config.brightnessRange.min },
            brightnessMax: { value: this.config.brightnessRange.max },
            glowMin: { value: this.config.glowRange.min },
            glowMax: { value: this.config.glowRange.max },
            maxDistance: { value: this.config.maxDistance },
            nearDistance: { value: this.config.nearDistance },
            
            // Color variation parameters
            enableColorVariation: { value: this.config.enableColorVariation ? 1.0 : 0.0 },
            hueVariation: { value: this.config.hueVariation },
            saturationVariation: { value: this.config.saturationVariation },
            colorSeed: { value: Math.random() * 1000.0 }, // Random seed per material
            
            // Animation parameters
            enablePulse: { value: this.config.enablePulse ? 1.0 : 0.0 },
            pulseSpeed: { value: this.config.pulseSpeed },
            pulseIntensity: { value: this.config.pulseIntensity },
            
            // LOD parameters
            enableLOD: { value: this.config.enableLOD ? 1.0 : 0.0 },
            lodDistance: { value: this.config.lodDistance }
        };
    }
    
    createShaderMaterial() {
        try {
            this.material = new THREE.ShaderMaterial({
                uniforms: this.uniforms,
                vertexShader: this.getVertexShader(),
                fragmentShader: this.getFragmentShader(),
                transparent: this.config.transparent,
                side: this.config.side,
                depthWrite: this.config.depthWrite,
                depthTest: this.config.depthTest,
                alphaTest: this.config.alphaTest
            });
            
            // Mark as Matrix shader material for identification
            this.material.userData.isMatrixShaderMaterial = true;
            this.material.userData.matrixIntensity = this.config.emissiveIntensity;
            
            console.log('CharacterShaderMaterial created with distance-based effects');
        } catch (error) {
            console.error('Failed to create character shader material:', error);
            this.createFallbackMaterial();
        }
    }
    
    getVertexShader() {
        return `
            varying vec3 vWorldPosition;
            varying float vDistance;
            
            uniform vec3 matrixCameraPosition;
            
            void main() {
                // Transform position to world space
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                
                // Calculate distance from camera
                vDistance = length(matrixCameraPosition - worldPosition.xyz);
                
                // Final position transformation
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `;
    }
    
    getFragmentShader() {
        return `
            varying vec3 vWorldPosition;
            varying float vDistance;
            
            uniform float time;
            uniform vec3 baseColor;
            uniform vec3 emissiveColor;
            uniform float emissiveIntensity;
            uniform float opacity;
            
            // Distance effect uniforms
            uniform float enableDistanceEffects;
            uniform float brightnessMin;
            uniform float brightnessMax;
            uniform float glowMin;
            uniform float glowMax;
            uniform float maxDistance;
            uniform float nearDistance;
            
            // Color variation uniforms
            uniform float enableColorVariation;
            uniform float hueVariation;
            uniform float saturationVariation;
            uniform float colorSeed;
            
            // Animation uniforms
            uniform float enablePulse;
            uniform float pulseSpeed;
            uniform float pulseIntensity;
            
            // Pseudo-random function
            float random(vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
            }
            
            void main() {
                // Base color
                vec3 finalColor = baseColor;
                vec3 finalEmissive = emissiveColor;
                float finalEmissiveIntensity = emissiveIntensity;
                float finalOpacity = opacity;
                
                // Distance-based effects
                if (enableDistanceEffects > 0.5) {
                    // Normalize distance (0.0 at nearDistance, 1.0 at maxDistance)
                    float normalizedDistance = clamp((vDistance - nearDistance) / (maxDistance - nearDistance), 0.0, 1.0);
                    
                    // Brightness increases as character gets closer (inverse distance)
                    float brightnessMultiplier = mix(brightnessMax, brightnessMin, normalizedDistance);
                    finalColor = finalColor * brightnessMultiplier;
                    
                    // Glow effect increases as character gets closer
                    float glowMultiplier = mix(glowMax, glowMin, normalizedDistance);
                    finalEmissiveIntensity = finalEmissiveIntensity * glowMultiplier;
                }
                
                // Color variation within green spectrum
                if (enableColorVariation > 0.5) {
                    // Use position-based seed for consistent variation per character
                    vec2 seed = vWorldPosition.xy + vec2(colorSeed);
                    float hueOffset = (random(seed) - 0.5) * 2.0 * hueVariation;
                    
                    // Simple green tint variation
                    finalColor = finalColor + vec3(0.0, hueOffset * 0.1, 0.0);
                    finalEmissive = finalEmissive + vec3(0.0, hueOffset * 0.05, 0.0);
                }
                
                // Pulse animation
                if (enablePulse > 0.5) {
                    float pulse = sin(time * pulseSpeed) * 0.5 + 0.5;
                    float pulseFactor = 1.0 + pulse * pulseIntensity;
                    finalEmissiveIntensity = finalEmissiveIntensity * pulseFactor;
                }
                
                // Combine base color and emissive
                vec3 combinedColor = finalColor + (finalEmissive * finalEmissiveIntensity);
                
                gl_FragColor = vec4(combinedColor, finalOpacity);
            }
        `;
    }
    
    createFallbackMaterial() {
        // Create a MeshStandardMaterial as fallback
        this.material = new THREE.MeshStandardMaterial({
            color: this.config.color,
            emissive: this.config.emissive,
            emissiveIntensity: this.config.emissiveIntensity,
            transparent: this.config.transparent,
            opacity: this.config.opacity,
            metalness: 0.0,
            roughness: 1.0
        });
        console.log('Using fallback standard material');
    }
    
    storeOriginalValues() {
        if (this.uniforms.baseColor) {
            return {
                color: this.uniforms.baseColor.value.clone(),
                emissive: this.uniforms.emissiveColor.value.clone(),
                emissiveIntensity: this.uniforms.emissiveIntensity.value,
                opacity: this.uniforms.opacity.value
            };
        }
        return {};
    }
    
    // Update methods
    update(deltaTime, cameraPosition) {
        this.animationTime += deltaTime / 1000;
        
        // Update time uniform for animations
        if (this.uniforms.time) {
            this.uniforms.time.value = this.animationTime;
        }
        
        // Update camera position for distance calculations
        if (this.uniforms.matrixCameraPosition && cameraPosition) {
            this.uniforms.matrixCameraPosition.value.copy(cameraPosition);
        }
    }
    
    // Control methods
    setColor(color) {
        if (this.uniforms.baseColor) {
            this.uniforms.baseColor.value.setHex(color);
            this.config.color = color;
        }
    }
    
    setEmissive(color) {
        if (this.uniforms.emissiveColor) {
            this.uniforms.emissiveColor.value.setHex(color);
            this.config.emissive = color;
        }
    }
    
    setEmissiveIntensity(intensity) {
        if (this.uniforms.emissiveIntensity) {
            this.uniforms.emissiveIntensity.value = Math.max(0, intensity);
            this.config.emissiveIntensity = intensity;
        }
    }
    
    setOpacity(opacity) {
        if (this.uniforms.opacity) {
            this.uniforms.opacity.value = Math.max(0, Math.min(1, opacity));
            this.config.opacity = opacity;
        }
    }
    
    // Distance effect controls
    setBrightnessRange(min, max) {
        if (this.uniforms.brightnessMin && this.uniforms.brightnessMax) {
            this.uniforms.brightnessMin.value = min;
            this.uniforms.brightnessMax.value = max;
            this.config.brightnessRange.min = min;
            this.config.brightnessRange.max = max;
        }
    }
    
    setGlowRange(min, max) {
        if (this.uniforms.glowMin && this.uniforms.glowMax) {
            this.uniforms.glowMin.value = min;
            this.uniforms.glowMax.value = max;
            this.config.glowRange.min = min;
            this.config.glowRange.max = max;
        }
    }
    
    setDistanceRange(near, max) {
        if (this.uniforms.nearDistance && this.uniforms.maxDistance) {
            this.uniforms.nearDistance.value = near;
            this.uniforms.maxDistance.value = max;
            this.config.nearDistance = near;
            this.config.maxDistance = max;
        }
    }
    
    // Feature toggles
    enableDistanceEffects(enabled) {
        if (this.uniforms.enableDistanceEffects) {
            this.uniforms.enableDistanceEffects.value = enabled ? 1.0 : 0.0;
            this.config.enableDistanceEffects = enabled;
        }
    }
    
    enableColorVariation(enabled) {
        if (this.uniforms.enableColorVariation) {
            this.uniforms.enableColorVariation.value = enabled ? 1.0 : 0.0;
            this.config.enableColorVariation = enabled;
        }
    }
    
    enablePulse(enabled) {
        if (this.uniforms.enablePulse) {
            this.uniforms.enablePulse.value = enabled ? 1.0 : 0.0;
            this.config.enablePulse = enabled;
        }
    }
    
    // Performance controls
    setLODDistance(distance) {
        if (this.uniforms.lodDistance) {
            this.uniforms.lodDistance.value = distance;
            this.config.lodDistance = distance;
        }
    }
    
    // Utility methods
    getMaterial() {
        return this.material;
    }
    
    isValid() {
        return this.material && !this.material.disposed;
    }
    
    clone() {
        return new CharacterShaderMaterial(this.config);
    }
    
    // Reset to original values
    reset() {
        if (this.originalValues.color && this.uniforms.baseColor) {
            this.uniforms.baseColor.value.copy(this.originalValues.color);
        }
        if (this.originalValues.emissive && this.uniforms.emissiveColor) {
            this.uniforms.emissiveColor.value.copy(this.originalValues.emissive);
        }
        if (this.originalValues.emissiveIntensity && this.uniforms.emissiveIntensity) {
            this.uniforms.emissiveIntensity.value = this.originalValues.emissiveIntensity;
        }
        if (this.originalValues.opacity && this.uniforms.opacity) {
            this.uniforms.opacity.value = this.originalValues.opacity;
        }
    }
    
    // Get configuration
    getConfig() {
        return { ...this.config };
    }
    
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        // Update uniforms based on new config
        Object.keys(newConfig).forEach(key => {
            if (this.uniforms[key]) {
                this.uniforms[key].value = newConfig[key];
            }
        });
    }
    
    // Cleanup
    dispose() {
        if (this.material) {
            this.material.dispose();
            this.material = null;
        }
        this.uniforms = {};
    }
}