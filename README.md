# Nom du framework

Mini-framework CSS et intégration de la maquette « Titre de la maquette ».
Projet du module Langages HTML & CSS avancés (ESGI, 3AW).

- **Site en ligne** : https://compte.github.io/depot/
- **Guide de style** : https://compte.github.io/depot/style-guide.html
- **Maquette** : https://www.figma.com/community/file/1643638758686893585/restaurant-website-template par Bhavesh Bhakta, sous licence CC BY 4.0

## Membres et rôles

| Prénom Nom | Compte GitHub | Ce que je réalise |
|---|---|---|
| Hakim CHEBAB | HakimChe | L'Eclipse Journal |
| Akasche MAHINTAN | AkshiiGit | L'Eclipse Chef & Philosophy |
| Thibault CLEMENT | ThibaultCle | L'Eclipse Menu |
| Ismaël ZEROUALI | Isma0216 | L'Eclipse Gallery |

## Lancer le projet

Prérequis : Node.js 22 (LTS).

```bash
npm install
npm run dev
```

Le site est servi sur http://localhost:4173 et se reconstruit à chaque modification.

| Commande | Rôle |
|---|---|
| `npm run build` | Construit le site dans `dist/` |
| `npm run lint` | Stylelint et html-validate |
| `npm test` | Régression visuelle, axe et débordement (Playwright) |
| `npm run lighthouse` | Audit Lighthouse avec les seuils du projet |
| `npm run quality` | Tout ce qui précède, comme la CI |

Avant le premier `npm test` en local : `npx playwright install chromium`.
Les captures de référence sont produites par la CI (onglet Actions → « Qualité et déploiement » → Run workflow → cocher « Mettre à jour les captures »).

## Le framework

### Design tokens

Décrivez vos tokens (couleurs, typographie, espacements, rayons) et leur origine dans la maquette.

### Architecture

Décrivez vos couches (`@layer`) et l'organisation de `src/scss/`.

### Composants

| Composant | Classe ou élément | Interactif | Accessibilité vérifiée |
|---|---|---|---|
| Bouton | `.button` | non | focus visible, contraste |
| Galerie (filtres, « Voir plus ») | `<fw-gallery>`, `.gallery` | oui | boutons `aria-pressed`, résultat annoncé (`aria-live`), focus déplacé sur les photos ajoutées, fonctionne sans JavaScript |
| Visionneuse | `<dialog class="lightbox">` | oui | `<dialog>` natif (piège du focus, Échap), flèches ← →, compteur annoncé, retour du focus sur la vignette |
| … | … | … | … |

## Pages intégrées

1. Accueil (`index.html`)
2. Menu (`menu.html`)
3. Gallery (`gallery.html`) : images de la maquette dans `assets/images-gallery/` (AVIF + WebP, 320 et 512 px)
4. …

## Accessibilité et qualité

Résultats Lighthouse, tests axe, vérifications au clavier et au lecteur d'écran.

## Bonus réalisés

…

## Usage de l'IA

Outils utilisés, pour quelles tâches, et ce que nous avons vérifié ou réécrit.
# framework-Akasche-Hakim-Thibault
