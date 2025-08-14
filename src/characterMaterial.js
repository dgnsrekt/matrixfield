import * as THREE from 'three';

export class CharacterMaterial {
    constructor(options = {}) {
        this.material = null;
        this.config = {
            // Matrix green color
            color: 0x00ff00,
            emissive: 0x003300,
            emissiveIntensity: 0.3,
            
            // Material properties
            transparent: true,
            opacity: 1.0,
            wireframe: false,
            side: THREE.DoubleSide,
            
            // Rendering properties
            depthWrite: true,
            depthTest: true,
            alphaTest: 0.01,
            
            // Custom properties
            matrixIntensity: 1.0,
            fadeDistance: 100,
            nearDistance: 10,
            
            ...options
        };
        
        this.createMaterial();
        this.originalValues = this.storeOriginalValues();
    }

    createMaterial() {
        try {
            // Use MeshStandardMaterial for proper emissive support
            this.material = new THREE.MeshStandardMaterial({
                color: this.config.color,
                emissive: this.config.emissive,
                emissiveIntensity: this.config.emissiveIntensity,
                transparent: this.config.transparent,
                opacity: this.config.opacity,
                wireframe: this.config.wireframe,
                side: this.config.side,
                depthWrite: this.config.depthWrite,
                depthTest: this.config.depthTest,
                alphaTest: this.config.alphaTest,
                // Matrix-style settings
                metalness: 0.0,
                roughness: 1.0
            });

            // Mark as Matrix material for identification
            this.material.userData.isMatrixMaterial = true;
            this.material.userData.matrixIntensity = this.config.matrixIntensity;
            
            console.log('CharacterMaterial created with Matrix green emissive');
        } catch (error) {
            console.error('Failed to create character material:', error);
            this.createFallbackMaterial();
        }
    }

    createFallbackMaterial() {
        this.material = new THREE.MeshBasicMaterial({
            color: this.config.color,
            transparent: true,
            opacity: this.config.opacity
        });
        console.log('Using fallback material');
    }

    storeOriginalValues() {
        return {
            color: this.material.color.clone(),
            emissive: this.material.emissive.clone(),
            emissiveIntensity: this.material.emissiveIntensity,
            opacity: this.material.opacity
        };
    }

    // Color and emissive controls
    setColor(color) {
        if (this.material) {
            this.material.color.setHex(color);
            this.config.color = color;
        }
    }

    setEmissive(color) {
        if (this.material) {
            this.material.emissive.setHex(color);
            this.config.emissive = color;
        }
    }

    setEmissiveIntensity(intensity) {
        if (this.material) {
            this.material.emissiveIntensity = Math.max(0, Math.min(1, intensity));
            this.config.emissiveIntensity = intensity;
        }
    }

    // Matrix-specific color variations
    setMatrixBrightness(brightness = 1.0) {
        const baseIntensity = this.config.emissiveIntensity;
        const newIntensity = baseIntensity * brightness;
        this.setEmissiveIntensity(newIntensity);
        
        // Adjust main color brightness too
        const baseColor = new THREE.Color(this.config.color);
        baseColor.multiplyScalar(brightness);
        this.material.color.copy(baseColor);
    }

    // Opacity controls
    setOpacity(opacity) {
        if (this.material) {
            this.material.opacity = Math.max(0, Math.min(1, opacity));
            this.config.opacity = opacity;
            
            // Ensure transparency is enabled for opacity < 1
            if (opacity < 1.0 && !this.material.transparent) {
                this.material.transparent = true;
                this.material.needsUpdate = true;
            }
        }
    }

    fadeOut(duration = 1000) {
        return this.animateOpacity(this.material.opacity, 0, duration);
    }

    fadeIn(duration = 1000) {
        return this.animateOpacity(this.material.opacity, 1, duration);
    }

    animateOpacity(fromOpacity, toOpacity, duration) {
        return new Promise((resolve) => {
            const startTime = Date.now();
            const startOpacity = fromOpacity;
            const deltaOpacity = toOpacity - startOpacity;

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Smooth easing function
                const eased = 1 - Math.pow(1 - progress, 3);
                const currentOpacity = startOpacity + deltaOpacity * eased;
                
                this.setOpacity(currentOpacity);
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            
            animate();
        });
    }

    // Wireframe controls
    setWireframe(wireframe) {
        if (this.material) {
            this.material.wireframe = wireframe;
            this.config.wireframe = wireframe;
            this.material.needsUpdate = true;
        }
    }

    toggleWireframe() {
        this.setWireframe(!this.material.wireframe);
    }

    // Distance-based effects (preparation for future enhancements)
    updateDistanceEffect(distance) {
        const { nearDistance, fadeDistance } = this.config;
        
        if (distance <= nearDistance) {
            // Close up - full intensity
            this.setMatrixBrightness(1.0);
            this.setOpacity(1.0);
        } else if (distance >= fadeDistance) {
            // Far away - faded
            this.setMatrixBrightness(0.3);
            this.setOpacity(0.3);
        } else {
            // Interpolate between near and far
            const factor = (distance - nearDistance) / (fadeDistance - nearDistance);
            const brightness = 1.0 - (factor * 0.7); // 1.0 to 0.3
            const opacity = 1.0 - (factor * 0.7);   // 1.0 to 0.3
            
            this.setMatrixBrightness(brightness);
            this.setOpacity(opacity);
        }
    }

    // Material state management
    reset() {
        if (this.material && this.originalValues) {
            this.material.color.copy(this.originalValues.color);
            this.material.emissive.copy(this.originalValues.emissive);
            this.material.emissiveIntensity = this.originalValues.emissiveIntensity;
            this.material.opacity = this.originalValues.opacity;
            this.material.needsUpdate = true;
        }
    }

    clone() {
        return new CharacterMaterial(this.config);
    }

    // Material information
    getInfo() {
        if (!this.material) return null;
        
        return {
            color: `#${this.material.color.getHexString()}`,
            emissive: `#${this.material.emissive.getHexString()}`,
            emissiveIntensity: this.material.emissiveIntensity,
            opacity: this.material.opacity,
            transparent: this.material.transparent,
            wireframe: this.material.wireframe,
            isMatrixMaterial: true
        };
    }

    // Validation
    isValid() {
        return this.material !== null && this.material instanceof THREE.Material;
    }

    // Access to underlying Three.js material
    getMaterial() {
        return this.material;
    }

    // Update material for rendering
    needsUpdate() {
        if (this.material) {
            this.material.needsUpdate = true;
        }
    }

    dispose() {
        if (this.material) {
            this.material.dispose();
            this.material = null;
        }
        this.originalValues = null;
        console.log('CharacterMaterial disposed');
    }
}