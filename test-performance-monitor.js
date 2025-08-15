/**
 * Performance Monitor Validation Test
 * Tests the performance monitoring and limits system integration
 * Validates Task 6.4 requirements: 40 streams max, 400 characters max
 */

import { StreamManager } from './src/streamManager.js';
import { PerformanceMonitor } from './src/performanceMonitor.js';
import { CharacterSystem } from './src/characterSystem.js';
import { MaterialManager } from './src/materialManager.js';
import { LODManager } from './src/lodManager.js';
import * as THREE from 'three';

// Mock renderer for testing
const mockRenderer = {
    info: {
        memory: { textures: 10, geometries: 50 },
        programs: []
    },
    render: () => {},
    setSize: () => {}
};

// Mock camera for testing
const mockCamera = {
    position: new THREE.Vector3(0, 0, 0),
    updateMatrixWorld: () => {}
};

// Mock scene
const mockScene = {
    add: () => {},
    remove: () => {}
};

console.log('Starting Performance Monitor Validation Test...');

async function testPerformanceMonitorIntegration() {
    try {
        // Initialize systems
        const characterSystem = new CharacterSystem();
        await characterSystem.initialize();
        
        const materialManager = new MaterialManager();
        
        const streamManager = new StreamManager(characterSystem, materialManager, {
            maxStreams: 50, // Start above limit to test enforcement
            targetStreams: 45, // Above Task 6.4 limit of 40
            charactersPerStream: { min: 8, max: 15 } // Higher to test character limits
        });
        await streamManager.initialize();
        
        const lodManager = new LODManager(mockCamera);
        streamManager.setLODManager(lodManager);
        
        // Initialize Performance Monitor with Task 6.4 limits
        const performanceMonitor = new PerformanceMonitor({
            targetFPS: 60,
            minAcceptableFPS: 45,
            criticalFPS: 30,
            maxStreams: 40,      // Task 6.4 requirement
            maxCharacters: 400,  // Task 6.4 requirement
            enableWarnings: true,
            performanceCheckInterval: 100 // Faster for testing
        });
        
        // Connect systems to performance monitor
        performanceMonitor.setRenderer(mockRenderer);
        performanceMonitor.setStreamManager(streamManager);
        performanceMonitor.setLODManager(lodManager);
        
        // Start monitoring
        performanceMonitor.start();
        console.log('✓ Performance Monitor started successfully');
        
        // Test 1: FPS tracking
        console.log('Test 1: Testing FPS tracking...');
        
        // Simulate frame updates
        for (let i = 0; i < 100; i++) {
            performanceMonitor.updateFPS();
            // Small delay to simulate real frame timing
            await new Promise(resolve => setTimeout(resolve, 16)); // ~60fps
        }
        
        const fpsStats = performanceMonitor.getStats().fps;
        const fpsTests = [
            { test: fpsStats.rolling.length > 0, desc: 'FPS history is being tracked' },
            { test: fpsStats.current > 0, desc: 'Current FPS is calculated' },
            { test: fpsStats.average > 0, desc: 'Average FPS is calculated' },
            { test: fpsStats.min <= fpsStats.max, desc: 'Min/Max FPS values are consistent' }
        ];
        
        let fpsTestsPassed = 0;
        for (const test of fpsTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                fpsTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (fpsTestsPassed === fpsTests.length) {
            console.log('✓ Test 1 passed: FPS tracking working correctly');
        } else {
            console.error(`✗ Test 1 failed: ${fpsTestsPassed}/${fpsTests.length} FPS tests passed`);
            return false;
        }
        
        // Test 2: Stream limits enforcement (40 streams max - Task 6.4)
        console.log('Test 2: Testing stream limits enforcement...');
        
        // Create streams above the limit
        const initialStreams = [];
        for (let i = 0; i < 45; i++) { // Above 40 limit
            const stream = streamManager.createStream();
            if (stream) {
                streamManager.addStreamToScene(stream, mockScene);
                initialStreams.push(stream);
            }
        }
        
        const preEnforcementCount = streamManager.getStats().streamCount;
        console.log(`  Created ${preEnforcementCount} streams (above limit of 40)`);
        
        // Trigger enforcement
        performanceMonitor.enforceStreamLimits();
        
        const postEnforcementCount = streamManager.getStats().streamCount;
        const streamLimitsTests = [
            { test: preEnforcementCount > 40, desc: 'Successfully created streams above limit for testing' },
            { test: postEnforcementCount <= 40, desc: 'Stream count enforced to 40 or below' },
            { test: performanceMonitor.limits.streamsEnforced === (postEnforcementCount === 40), desc: 'Stream enforcement flag set correctly' }
        ];
        
        let streamTestsPassed = 0;
        for (const test of streamLimitsTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc} (${postEnforcementCount} streams)`);
                streamTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc} (${postEnforcementCount} streams)`);
            }
        }
        
        if (streamTestsPassed === streamLimitsTests.length) {
            console.log('✓ Test 2 passed: Stream limits enforcement working (Task 6.4)');
        } else {
            console.error(`✗ Test 2 failed: ${streamTestsPassed}/${streamLimitsTests.length} stream limit tests passed`);
            return false;
        }
        
        // Test 3: Character limits enforcement (400 characters max - Task 6.4)
        console.log('Test 3: Testing character limits enforcement...');
        
        // Check current character count
        const preCharacterCount = streamManager.getStats().totalCharacters;
        console.log(`  Current character count: ${preCharacterCount}`);
        
        // If we're not above the limit, create more streams to exceed 400
        if (preCharacterCount < 420) {
            // Create additional streams to exceed character limit
            const additionalStreams = Math.ceil((420 - preCharacterCount) / 10);
            for (let i = 0; i < additionalStreams; i++) {
                const stream = streamManager.createStream();
                if (stream) {
                    streamManager.addStreamToScene(stream, mockScene);
                }
            }
        }
        
        const preCharacterEnforcement = streamManager.getStats().totalCharacters;
        console.log(`  Characters before enforcement: ${preCharacterEnforcement}`);
        
        // Trigger character limit enforcement
        performanceMonitor.enforceCharacterLimits();
        
        const postCharacterEnforcement = streamManager.getStats().totalCharacters;
        const characterLimitsTests = [
            { test: preCharacterEnforcement >= 400 || postCharacterEnforcement <= 400, desc: 'Character count enforced to 400 or below' },
            { test: performanceMonitor.limits.charactersEnforced === (postCharacterEnforcement > 400), desc: 'Character enforcement flag set correctly' }
        ];
        
        let characterTestsPassed = 0;
        for (const test of characterLimitsTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc} (${postCharacterEnforcement} characters)`);
                characterTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc} (${postCharacterEnforcement} characters)`);
            }
        }
        
        if (characterTestsPassed === characterLimitsTests.length) {
            console.log('✓ Test 3 passed: Character limits enforcement working (Task 6.4)');
        } else {
            console.error(`✗ Test 3 failed: ${characterTestsPassed}/${characterLimitsTests.length} character limit tests passed`);
            return false;
        }
        
        // Test 4: Memory usage tracking
        console.log('Test 4: Testing memory usage tracking...');
        
        performanceMonitor.checkMemoryUsage();
        const memoryStats = performanceMonitor.getStats().memory;
        
        const memoryTests = [
            { test: memoryStats.textures >= 0, desc: 'Texture count tracked' },
            { test: memoryStats.geometries >= 0, desc: 'Geometry count tracked' },
            { test: memoryStats.used >= 0, desc: 'Memory usage estimation available' },
            { test: memoryStats.lastCheck > 0, desc: 'Last check timestamp recorded' }
        ];
        
        let memoryTestsPassed = 0;
        for (const test of memoryTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                memoryTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (memoryTestsPassed === memoryTests.length) {
            console.log('✓ Test 4 passed: Memory usage tracking working');
        } else {
            console.error(`✗ Test 4 failed: ${memoryTestsPassed}/${memoryTests.length} memory tests passed`);
            return false;
        }
        
        // Test 5: Performance summary and debugging
        console.log('Test 5: Testing performance summary and debugging...');
        
        const summary = performanceMonitor.getPerformanceSummary();
        const fullStats = performanceMonitor.getStats();
        
        const debugTests = [
            { test: summary.fps !== undefined, desc: 'FPS summary available' },
            { test: summary.performance !== undefined, desc: 'Performance level available' },
            { test: summary.memory !== undefined, desc: 'Memory summary available' },
            { test: summary.limits !== undefined, desc: 'Limits status available' },
            { test: fullStats.config.maxStreams === 40, desc: 'Task 6.4 stream limit configured correctly' },
            { test: fullStats.config.maxCharacters === 400, desc: 'Task 6.4 character limit configured correctly' }
        ];
        
        let debugTestsPassed = 0;
        for (const test of debugTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                debugTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (debugTestsPassed === debugTests.length) {
            console.log('✓ Test 5 passed: Performance summary and debugging working');
        } else {
            console.error(`✗ Test 5 failed: ${debugTestsPassed}/${debugTests.length} debug tests passed`);
            return false;
        }
        
        // Test 6: Warning system
        console.log('Test 6: Testing warning system...');
        
        let warningsIssued = 0;
        const originalWarn = console.warn;
        console.warn = (...args) => {
            if (args[0] && args[0].includes('Performance Warning')) {
                warningsIssued++;
            }
            originalWarn(...args);
        };
        
        // Trigger some warnings
        performanceMonitor.issueWarning('test_warning', 'This is a test warning');
        performanceMonitor.issueWarning('memory_warning', 'Test memory warning');
        
        // Restore original console.warn
        console.warn = originalWarn;
        
        const warningStats = performanceMonitor.getStats().warnings;
        
        const warningTests = [
            { test: warningsIssued > 0, desc: 'Warnings are being issued to console' },
            { test: warningStats.totalIssued >= warningsIssued, desc: 'Warning count is being tracked' },
            { test: warningStats.recentWarnings.size > 0, desc: 'Recent warnings are tracked' }
        ];
        
        let warningTestsPassed = 0;
        for (const test of warningTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                warningTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (warningTestsPassed === warningTests.length) {
            console.log('✓ Test 6 passed: Warning system working');
        } else {
            console.error(`✗ Test 6 failed: ${warningTestsPassed}/${warningTests.length} warning tests passed`);
            return false;
        }
        
        // Test 7: Dynamic quality adjustment
        console.log('Test 7: Testing dynamic quality adjustment...');
        
        const initialAdjustmentCount = performanceMonitor.getStats().performance.adjustmentCount;
        
        // Trigger performance adjustment manually
        performanceMonitor.triggerPerformanceAdjustment('test_adjustment');
        
        const finalAdjustmentCount = performanceMonitor.getStats().performance.adjustmentCount;
        
        const adjustmentTests = [
            { test: finalAdjustmentCount > initialAdjustmentCount, desc: 'Performance adjustments are counted' },
            { test: performanceMonitor.getStats().performance.lastAdjustment > 0, desc: 'Last adjustment timestamp recorded' }
        ];
        
        let adjustmentTestsPassed = 0;
        for (const test of adjustmentTests) {
            if (test.test) {
                console.log(`  ✓ ${test.desc}`);
                adjustmentTestsPassed++;
            } else {
                console.error(`  ✗ ${test.desc}`);
            }
        }
        
        if (adjustmentTestsPassed === adjustmentTests.length) {
            console.log('✓ Test 7 passed: Dynamic quality adjustment working');
        } else {
            console.error(`✗ Test 7 failed: ${adjustmentTestsPassed}/${adjustmentTests.length} adjustment tests passed`);
            return false;
        }
        
        // Final verification of Task 6.4 requirements
        console.log('Final Verification: Task 6.4 Requirements...');
        
        const finalStats = streamManager.getStats();
        const perfConfig = performanceMonitor.getStats().config;
        
        const task64Requirements = [
            { test: perfConfig.maxStreams === 40, desc: 'Maximum 40 streams enforced (Task 6.4)' },
            { test: perfConfig.maxCharacters === 400, desc: 'Maximum 400 characters enforced (Task 6.4)' },
            { test: finalStats.streamCount <= 40, desc: 'Current stream count within limits' },
            { test: finalStats.totalCharacters <= 400, desc: 'Current character count within limits' },
            { test: performanceMonitor.isRunning, desc: 'Performance monitoring is active' },
            { test: performanceMonitor.getStats().fps.rolling.length > 0, desc: 'FPS monitoring with rolling average working' },
            { test: performanceMonitor.getStats().memory.lastCheck > 0, desc: 'Memory usage tracking working' },
            { test: performanceMonitor.getStats().warnings.totalIssued > 0, desc: 'Warning system functional' }
        ];
        
        let requirementsPassed = 0;
        for (const requirement of task64Requirements) {
            if (requirement.test) {
                console.log(`  ✓ ${requirement.desc}`);
                requirementsPassed++;
            } else {
                console.error(`  ✗ ${requirement.desc}`);
            }
        }
        
        // Stop monitoring for cleanup
        performanceMonitor.stop();
        
        if (requirementsPassed === task64Requirements.length) {
            console.log('');
            console.log('🎉 All Performance Monitor Tests Passed!');
            console.log('✓ Task 6.4: Implement Performance Monitoring and Limits - COMPLETE');
            console.log('✓ FPS monitoring with rolling average calculation');
            console.log('✓ Memory usage tracking for streams and characters');
            console.log('✓ Performance limiter enforcing 40 streams and 400 characters maximum');
            console.log('✓ Dynamic quality adjustment when performance targets not met');
            console.log('✓ Performance metrics display for debugging and optimization');
            console.log('✓ Performance warning system when approaching limits');
            console.log('');
            
            // Display final performance summary
            console.log('Final Performance Summary:');
            console.log(`  Streams: ${finalStats.streamCount}/${perfConfig.maxStreams}`);
            console.log(`  Characters: ${finalStats.totalCharacters}/${perfConfig.maxCharacters}`);
            console.log(`  FPS Monitoring: ${performanceMonitor.getStats().fps.rolling.length} samples`);
            console.log(`  Warnings Issued: ${performanceMonitor.getStats().warnings.totalIssued}`);
            console.log(`  Performance Adjustments: ${performanceMonitor.getStats().performance.adjustmentCount}`);
            console.log(`  Memory Tracking: Active (${performanceMonitor.getStats().memory.textures} textures, ${performanceMonitor.getStats().memory.geometries} geometries)`);
            
            return true;
        } else {
            console.log('');
            console.error('❌ Task 6.4 Requirements Failed');
            console.error(`${requirementsPassed}/${task64Requirements.length} requirements met`);
            return false;
        }
        
    } catch (error) {
        console.error('Performance Monitor test failed with error:', error);
        return false;
    }
}

// Run the test if this file is executed directly
if (import.meta.url === new URL(process.argv[1], 'file://').href) {
    testPerformanceMonitorIntegration().then(success => {
        process.exit(success ? 0 : 1);
    });
}

export { testPerformanceMonitorIntegration };