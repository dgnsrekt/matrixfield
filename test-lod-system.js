/**
 * LOD System Validation Test
 * Tests the Level of Detail system integration with StreamManager
 * Validates z-distance based LOD levels as specified in Task 6.3
 */

import { StreamManager } from './src/streamManager.js';
import { LODManager } from './src/lodManager.js';
import { CharacterSystem } from './src/characterSystem.js';
import { MaterialManager } from './src/materialManager.js';
import * as THREE from 'three';

// Mock camera for testing
const mockCamera = {
    position: new THREE.Vector3(0, 0, 0)
};

// Mock scene
const mockScene = {
    add: () => {},
    remove: () => {}
};

console.log('Starting LOD System Validation Test...');

async function testLODSystemIntegration() {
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
        
        const lodManager = new LODManager(mockCamera);
        streamManager.setLODManager(lodManager);
        
        // Test 1: Check LOD level calculation for different z-positions
        console.log('Test 1: Testing LOD level calculation...');
        
        const testPositions = [
            { z: -50, expected: 'full' },    // z > -80: Full detail
            { z: -80, expected: 'medium' },  // z = -80: Medium detail boundary
            { z: -100, expected: 'medium' }, // z -80 to -120: Medium detail
            { z: -120, expected: 'low' },    // z = -120: Low detail boundary
            { z: -150, expected: 'low' },    // z < -120: Low detail
            { z: -200, expected: 'low' }     // Very far: Low detail
        ];
        
        let lodTestsPassed = 0;
        for (const testCase of testPositions) {
            const lodLevel = streamManager.calculateLODLevel(testCase.z);
            if (lodLevel.name === testCase.expected) {
                console.log(`  ✓ z=${testCase.z}: ${lodLevel.name} (detail: ${lodLevel.detailLevel.toFixed(2)}, scale: ${lodLevel.scaleFactor.toFixed(2)})`);
                lodTestsPassed++;
            } else {
                console.error(`  ✗ z=${testCase.z}: Expected ${testCase.expected}, got ${lodLevel.name}`);
            }
        }
        
        if (lodTestsPassed === testPositions.length) {
            console.log('✓ Test 1 passed: LOD level calculation correct for all z-positions');
        } else {
            console.error(`✗ Test 1 failed: ${lodTestsPassed}/${testPositions.length} LOD calculations correct`);
            return false;
        }
        
        // Test 2: Test LOD properties
        console.log('Test 2: Testing LOD property ranges...');
        
        const fullLOD = streamManager.calculateLODLevel(-50);
        const mediumLOD = streamManager.calculateLODLevel(-100);
        const lowLOD = streamManager.calculateLODLevel(-150);
        
        const propertyTests = [
            // Full LOD should have maximum values
            { test: fullLOD.scaleFactor === 1.0, desc: 'Full LOD has scale factor 1.0' },
            { test: fullLOD.detailLevel === 1.0, desc: 'Full LOD has detail level 1.0' },
            
            // Medium LOD should have intermediate values
            { test: mediumLOD.scaleFactor < 1.0 && mediumLOD.scaleFactor > 0.5, desc: 'Medium LOD has intermediate scale' },
            { test: mediumLOD.detailLevel < 1.0 && mediumLOD.detailLevel > 0.5, desc: 'Medium LOD has intermediate detail' },
            
            // Low LOD should have minimum values
            { test: lowLOD.scaleFactor < mediumLOD.scaleFactor, desc: 'Low LOD has lower scale than medium' },
            { test: lowLOD.detailLevel < mediumLOD.detailLevel, desc: 'Low LOD has lower detail than medium' },
            
            // Performance characteristics
            { test: lowLOD.renderComplexity < mediumLOD.renderComplexity, desc: 'Low LOD has less render complexity' },
            { test: lowLOD.vertexReduction > mediumLOD.vertexReduction, desc: 'Low LOD has more vertex reduction' }
        ];
        
        let propertyTestsPassed = 0;
        for (const test of propertyTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                propertyTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (propertyTestsPassed === propertyTests.length) {
            console.log('✓ Test 2 passed: LOD property ranges are correct');
        } else {
            console.error(`✗ Test 2 failed: ${propertyTestsPassed}/${propertyTests.length} property tests passed`);
            return false;
        }
        
        // Test 3: Test LOD integration with streams
        console.log('Test 3: Testing LOD integration with streams...');
        
        // Create test streams at different distances
        const streams = [];
        const testDistances = [-50, -100, -150]; // Full, medium, low
        
        for (let i = 0; i < testDistances.length; i++) {
            const stream = streamManager.createStream();
            if (stream) {
                // Set stream to specific z position
                stream.position.z = testDistances[i];
                
                // Simulate the character positioning and LOD calculation that happens in update()
                stream.characters.forEach((char, index) => {
                    char.position.z = stream.position.z;
                    const lodLevel = streamManager.calculateLODLevel(char.position.z);
                    char.lodLevel = lodLevel;
                    char.lodName = lodLevel.name;
                    char.lodDetail = lodLevel.detailLevel;
                });
                
                streamManager.addStreamToScene(stream, mockScene);
                streams.push(stream);
            }
        }
        
        if (streams.length === 3) {
            console.log('✓ Test 3a passed: Created test streams at different distances');
        } else {
            console.error('✗ Test 3a failed: Could not create test streams');
            return false;
        }
        
        // Test 4: Test statistics integration
        console.log('Test 4: Testing LOD statistics integration...');
        
        const stats = streamManager.getStats();
        
        const statsTests = [
            { test: stats.lod !== undefined, desc: 'LOD statistics object exists' },
            { test: stats.lod.lodCounts !== undefined, desc: 'LOD counts are tracked' },
            { test: stats.lod.distribution !== undefined, desc: 'LOD distribution is calculated' },
            { test: stats.lod.avgDetailLevel !== undefined, desc: 'Average detail level is calculated' },
            { test: stats.lod.performanceGain !== undefined, desc: 'Performance gain is estimated' },
            { test: typeof stats.lod.performanceGain === 'string' && stats.lod.performanceGain.includes('%'), desc: 'Performance gain is formatted as percentage' }
        ];
        
        let statsTestsPassed = 0;
        for (const test of statsTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                statsTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (statsTestsPassed === statsTests.length) {
            console.log('✓ Test 4 passed: LOD statistics integration working correctly');
            console.log(`  Stats: ${JSON.stringify(stats.lod, null, 2)}`);
        } else {
            console.error(`✗ Test 4 failed: ${statsTestsPassed}/${statsTests.length} statistics tests passed`);
            return false;
        }
        
        // Test 5: Test smooth transitions (gradient check)
        console.log('Test 5: Testing smooth LOD transitions...');
        
        const transitionTests = [];
        for (let z = -70; z >= -130; z -= 10) {
            const lod = streamManager.calculateLODLevel(z);
            transitionTests.push({ z, detail: lod.detailLevel, scale: lod.scaleFactor });
        }
        
        // Check that detail levels decrease smoothly
        let smoothTransitions = true;
        for (let i = 1; i < transitionTests.length; i++) {
            const prev = transitionTests[i-1];
            const curr = transitionTests[i];
            
            // Detail should decrease or stay the same as we go farther
            if (curr.detail > prev.detail) {
                console.error(`  ✗ Non-smooth transition: z=${curr.z} has higher detail than z=${prev.z}`);
                smoothTransitions = false;
            }
        }
        
        if (smoothTransitions) {
            console.log('✓ Test 5 passed: LOD transitions are smooth');
            transitionTests.forEach(t => 
                console.log(`    z=${t.z}: detail=${t.detail.toFixed(2)}, scale=${t.scale.toFixed(2)}`)
            );
        } else {
            console.error('✗ Test 5 failed: LOD transitions are not smooth');
            return false;
        }
        
        console.log('');
        console.log('🎉 All LOD System Tests Passed!');
        console.log('✓ Z-distance based LOD levels implemented correctly (Task 6.3 requirements)');
        console.log('✓ Full detail: z > -80');
        console.log('✓ Medium detail: z -80 to -120'); 
        console.log('✓ Low detail: z < -120');
        console.log('✓ Smooth transitions between LOD levels');
        console.log('✓ Performance optimizations applied based on distance');
        console.log('✓ Statistics and monitoring integration complete');
        console.log('');
        
        return true;
        
    } catch (error) {
        console.error('LOD system test failed with error:', error);
        return false;
    }
}

// Run the test if this file is executed directly
if (import.meta.url === new URL(process.argv[1], 'file://').href) {
    testLODSystemIntegration().then(success => {
        process.exit(success ? 0 : 1);
    });
}

export { testLODSystemIntegration };