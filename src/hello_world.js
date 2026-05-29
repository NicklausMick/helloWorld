/**
 * Script JavaScript pour afficher "Hello, World!".
 */

function helloWorld() {
    console.log("Hello, World! 🌍");
}

// Exécuter la fonction si le script est lancé directement
if (require.main === module) {
    helloWorld();
}

// Exporter la fonction pour les tests
module.exports = { helloWorld };
