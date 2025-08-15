/**
 * Simple test to validate frustum culling implementation
 * This test checks that:
 * 1. StreamManager has frustum culler connected
 * 2. Frustum culling functions exist and work
 * 3. Stream visibility state is managed correctly
 */

import { StreamManager } from './src/streamManager.js';
import { FrustumCuller } from './src/frustumCuller.js';
import { CharacterSystem } from './src/characterSystem.js';
import { MaterialManager } from './src/materialManager.js';
import * as THREE from 'three';

// Mock camera for testing
const mockCamera = {
    projectionMatrix: new THREE.Matrix4(),
    matrixWorldInverse: new THREE.Matrix4(),
    position: new THREE.Vector3(0, 0, 0)
};

// Mock scene
const mockScene = {
    add: () => {},
    remove: () => {}
};

console.log('Starting Frustum Culling Validation Test...');

async function testFrustumCullingIntegration() {
    try {
        // Initialize systems
        const characterSystem = new CharacterSystem();
        await characterSystem.initialize();
        
        const materialManager = new MaterialManager();
        
        const streamManager = new StreamManager(characterSystem, materialManager, {
            maxStreams: 5,
            charactersPerStream: { min: 3, max: 5 }
        });
        await streamManager.initialize();
        
        const frustumCuller = new FrustumCuller(mockCamera);
        
        // Test 1: Check that frustum culler can be connected
        console.log('Test 1: Connecting frustum culler to StreamManager...');
        streamManager.setFrustumCuller(frustumCuller);
        
        if (streamManager.frustumCuller === frustumCuller) {
            console.log('✓ Test 1 passed: Frustum culler connected successfully');
        } else {
            console.error('✗ Test 1 failed: Frustum culler not connected');
            return false;
        }
        
        // Test 2: Create test streams
        console.log('Test 2: Creating test streams...');
        const streams = [];
        for (let i = 0; i < 3; i++) {
            const stream = streamManager.createStream();
            if (stream) {
                streamManager.addStreamToScene(stream, mockScene);
                streams.push(stream);
            }
        }
        
        if (streams.length === 3) {
            console.log('✓ Test 2 passed: Created 3 test streams');
        } else {
            console.error('✗ Test 2 failed: Could not create test streams');
            return false;
        }
        
        // Test 3: Test stream bounds calculation
        console.log('Test 3: Testing stream bounds calculation...');
        const firstStream = streams[0];
        const bounds = streamManager.calculateStreamBounds(firstStream);
        
        if (bounds && bounds.center && bounds.min && bounds.max) {
            console.log('✓ Test 3 passed: Stream bounds calculation works');
            console.log(`  Stream bounds: center(${bounds.center.x.toFixed(1)}, ${bounds.center.y.toFixed(1)}, ${bounds.center.z.toFixed(1)})`);
        } else {
            console.error('✗ Test 3 failed: Stream bounds calculation failed');
            return false;
        }
        
        // Test 4: Test frustum culling functionality
        console.log('Test 4: Testing frustum culling functionality...');
        
        // Enable frustum culling
        frustumCuller.setEnabled(true);
        
        // Perform culling
        const cullingResult = streamManager.cullStreams();
        
        if (typeof cullingResult.visible === 'number' && typeof cullingResult.culled === 'number') {
            console.log('✓ Test 4 passed: Frustum culling returns valid results');
            console.log(`  Culling result: ${cullingResult.visible} visible, ${cullingResult.culled} culled`);
        } else {
            console.error('✗ Test 4 failed: Frustum culling returned invalid results');
            return false;
        }
        
        // Test 5: Test culling disable/enable
        console.log('Test 5: Testing frustum culling enable/disable...');
        
        // Disable culling
        frustumCuller.setEnabled(false);
        const cullingDisabled = streamManager.cullStreams();
        
        // Enable culling
        frustumCuller.setEnabled(true);
        const cullingEnabled = streamManager.cullStreams();
        
        if (cullingDisabled.visible >= cullingEnabled.visible) {
            console.log('✓ Test 5 passed: Disabling culling shows more/equal streams as visible');
        } else {
            console.error('✗ Test 5 failed: Culling disable/enable logic incorrect');
            return false;
        }
        
        // Test 6: Test stats integration
        console.log('Test 6: Testing stats integration...');
        const streamStats = streamManager.getStats();
        
        if (streamStats.frustumCulling && 
            typeof streamStats.frustumCulling.enabled === 'boolean' &&
            typeof streamStats.frustumCulling.visibleStreams === 'number' &&
            typeof streamStats.frustumCulling.culledStreams === 'number') {
            console.log('✓ Test 6 passed: Frustum culling stats integrated correctly');
            console.log(`  Stats: enabled=${streamStats.frustumCulling.enabled}, visible=${streamStats.frustumCulling.visibleStreams}, culled=${streamStats.frustumCulling.culledStreams}`);
        } else {
            console.error('✗ Test 6 failed: Frustum culling stats not properly integrated');
            return false;
        }
        
        console.log('');
        console.log('🎉 All Frustum Culling Tests Passed!');
        console.log('Frustum culling system is properly integrated with StreamManager');
        console.log('');
        
        return true;
        
    } catch (error) {
        console.error('Frustum culling test failed with error:', error);
        return false;
    }
}

// Run the test if this file is executed directly
if (import.meta.url === new URL(process.argv[1], 'file://').href) {
    testFrustumCullingIntegration().then(success => {
        process.exit(success ? 0 : 1);
    });
}

export { testFrustumCullingIntegration };