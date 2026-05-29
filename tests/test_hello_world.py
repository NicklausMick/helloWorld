#!/usr/bin/env python3
"""
Tests pour le script Python hello_world.py.
"""

import sys
import os

# Ajouter le dossier src au chemin de recherche des modules
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '../src')))

from hello_world import hello_world
import io
import unittest


class TestHelloWorld(unittest.TestCase):
    """Classe de test pour la fonction hello_world."""

    def test_hello_world_output(self):
        """Teste si la fonction hello_world affiche le bon message."""
        # Capturer la sortie standard
        captured_output = io.StringIO()
        sys.stdout = captured_output

        # Appeler la fonction
        hello_world()

        # Rétablir la sortie standard
        sys.stdout = sys.__stdout__

        # Vérifier la sortie
        self.assertEqual(captured_output.getvalue().strip(), "Hello, World! 🌍")


if __name__ == "__main__":
    unittest.main()
