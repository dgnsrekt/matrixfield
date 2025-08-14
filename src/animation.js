export class AnimationLoop {
    constructor(renderer, scene, camera) {
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        
        this.isRunning = false;
        this.animationId = null;
        this.frameCount = 0;
        this.startTime = performance.now();
        this.previousTime = this.startTime;
        this.deltaTime = 0;
        this.fps = 0;
        this.fpsCounter = 0;
        this.fpsLastTime = this.startTime;
        
        this.updateCallbacks = [];
        this.renderCallbacks = [];
        
        this.targetFPS = 60;
        this.targetFrameTime = 1000 / this.targetFPS;
        
        this.bind();
    }

    bind() {
        this.animate = this.animate.bind(this);
    }

    addUpdateCallback(callback) {
        this.updateCallbacks.push(callback);
    }

    removeUpdateCallback(callback) {
        const index = this.updateCallbacks.indexOf(callback);
        if (index > -1) {
            this.updateCallbacks.splice(index, 1);
        }
    }

    addRenderCallback(callback) {
        this.renderCallbacks.push(callback);
    }

    removeRenderCallback(callback) {
        const index = this.renderCallbacks.indexOf(callback);
        if (index > -1) {
            this.renderCallbacks.splice(index, 1);
        }
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.startTime = performance.now();
            this.previousTime = this.startTime;
            this.animate();
            console.log('Animation loop started');
        }
    }

    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
                this.animationId = null;
            }
            console.log('Animation loop stopped');
        }
    }

    restart() {
        this.stop();
        this.start();
    }

    animate() {
        if (!this.isRunning) {
            return;
        }

        const currentTime = performance.now();
        this.deltaTime = currentTime - this.previousTime;
        this.previousTime = currentTime;

        this.updateFPS(currentTime);

        this.update(this.deltaTime);
        this.render();

        this.frameCount++;
        this.animationId = requestAnimationFrame(this.animate);
    }

    update(deltaTime) {
        for (const callback of this.updateCallbacks) {
            try {
                callback(deltaTime);
            } catch (error) {
                console.error('Error in update callback:', error);
            }
        }
    }

    render() {
        try {
            this.renderer.render(this.scene, this.camera);
            
            for (const callback of this.renderCallbacks) {
                try {
                    callback();
                } catch (error) {
                    console.error('Error in render callback:', error);
                }
            }
        } catch (error) {
            console.error('Error during rendering:', error);
        }
    }

    updateFPS(currentTime) {
        this.fpsCounter++;
        
        if (currentTime - this.fpsLastTime >= 1000) {
            this.fps = this.fpsCounter;
            this.fpsCounter = 0;
            this.fpsLastTime = currentTime;
        }
    }

    getFPS() {
        return this.fps;
    }

    getDeltaTime() {
        return this.deltaTime;
    }

    getFrameCount() {
        return this.frameCount;
    }

    getElapsedTime() {
        return performance.now() - this.startTime;
    }

    isAnimating() {
        return this.isRunning;
    }

    dispose() {
        this.stop();
        this.updateCallbacks.length = 0;
        this.renderCallbacks.length = 0;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        console.log('Animation loop disposed');
    }
}