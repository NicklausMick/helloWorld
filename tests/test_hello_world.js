/**
 * Tests pour le script JavaScript hello_world.js.
 */

const { helloWorld } = require('../src/hello_world');
const assert = require('assert');

// Sauvegarder la fonction console.log originale
const originalLog = console.log;
let capturedOutput = '';

// Remplacer console.log pour capturer la sortie
console.log = function(message) {
    capturedOutput = message;
    originalLog(message);
};

// Exécuter le test
try {
    helloWorld();
    assert.strictEqual(capturedOutput, "Hello, World! 🌍");
    console.log("✅ Test passé : La fonction helloWorld affiche le bon message.");
} catch (error) {
    console.error("❌ Test échoué :", error.message);
    process.exit(1);
} finally {
    // Rétablir console.log
    console.log = originalLog;
}
