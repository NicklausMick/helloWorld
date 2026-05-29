# helloWorld 🌍

Un repository simple pour démontrer des exemples de code "Hello World" dans plusieurs langages.

## Structure du projet

```
helloWorld/
├── README.md
├── .gitignore
├── package.json
├── requirements.txt
├── src/
│   ├── hello_world.py
│   ├── hello_world.js
│   └── hello_world.sh
└── tests/
    ├── test_hello_world.py
    └── test_hello_world.js
```

## Langages supportés

- **Python** : `src/hello_world.py`
- **JavaScript** : `src/hello_world.js`
- **Bash** : `src/hello_world.sh`

## Installation et exécution

### Python
1. Assurez-vous d'avoir Python installé.
2. Exécutez le script :
   ```bash
   python3 src/hello_world.py
   ```

### JavaScript
1. Assurez-vous d'avoir Node.js installé.
2. Exécutez le script :
   ```bash
   node src/hello_world.js
   ```

### Bash
1. Donnez les permissions d'exécution :
   ```bash
   chmod +x src/hello_world.sh
   ```
2. Exécutez le script :
   ```bash
   ./src/hello_world.sh
   ```

## Tests

### Python
Installez les dépendances et exécutez les tests :
```bash
pip install -r requirements.txt
python3 -m pytest tests/test_hello_world.py
```

### JavaScript
Exécutez les tests avec Node.js :
```bash
node tests/test_hello_world.js
```

## Contribution

N'hésitez pas à ajouter d'autres exemples de code ou à améliorer ceux existants !
