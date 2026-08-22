# Convertisseur de Devises

Une application web simple permettant de convertir un montant d'une devise vers une autre (XOF, EUR, USD), avec des taux de change récupérés en temps réel.

## Fonctionnalités

- Sélection de la devise de départ et de la devise de change (XOF, EUR, USD)
- Saisie du montant à convertir
- Récupération des taux de change en temps réel via une API externe
- Affichage instantané du résultat de la conversion
- Gestion des erreurs (montant invalide, échec de la requête API)

## Technologies utilisées

- **HTML5**
- **JavaScript** (vanilla, sans framework)
- **Tailwind CSS v4** (via `@tailwindcss/cli`)
- **ExchangeRate-API** — API gratuite pour les taux de change en temps réel

## Structure du projet

```
convertisseur_devises/
├── index.html       # Structure de la page et du formulaire
├── index.js         # Logique de conversion et appel à l'API
├── default.css       # Fichier source Tailwind (@import "tailwindcss")
├── src/
│   └── style.css     # Feuille de style Tailwind compilée
├── package.json
└── package-lock.json
```

## Installation et utilisation

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/axel7-crypto/convertisseur_devises.git
   cd convertisseur_devises
   ```

2. Installer les dépendances :
   ```bash
   npm install
   ```

3. (Re)générer la feuille de style Tailwind si besoin :
   ```bash
   npx @tailwindcss/cli -i default.css -o src/style.css
   ```

4. Ouvrir `index.html` dans un navigateur (ou servir le dossier avec un serveur local, par exemple l'extension "Live Server" de VS Code).

## Utilisation

1. Choisir la devise de départ.
2. Choisir la devise de change.
3. Entrer le montant à convertir.
4. Cliquer sur **Envoyer** pour afficher le taux d'échange et le montant converti.

## Auteur

**Axel Kouakou** — [@axel7-crypto](https://github.com/axel7-crypto)
