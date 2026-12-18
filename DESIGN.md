---
name: SELVA BRAVA — Expéditions fluviales
version: 2.0
direction: "Nuit sur le fleuve : site sombre, cinématographique, photos plein cadre"
colors:
  nuit: "#0A1617"         # fond de tout le site
  encre: "#0F2627"        # panneau du formulaire
  fleuve: "#1D4A47"       # fonds de secours des images
  sable: "#EDE4D0"        # texte principal
  jaune-heliconia: "#E3B23C" # accents, bandeau défilant, bande « garanties », focus
  urucum: "#C4471D"       # SEULE couleur des boutons — survol #A33914
fonts:
  titres: "Big Shoulders Display 900, CAPITALES, interlignage 0.86"
  libelles: "Big Shoulders Display 600, capitales espacées 0.16–0.24em"
  texte: "Source Serif 4, 400, 17–18 px"
type-scale:
  h1: "64 → 200 px"
  h2: "56 → 150 px"
  chiffre: "52 px"
spacing:
  max-width: 1360px
  marge: "20 → 72 px"
  section: "80 → 170 px"
radius: 2px
breakpoints: [1024px, 760px]
---

# SELVA BRAVA — DESIGN.md (rendu A, v2)

## 1. Direction
Un film plutôt qu'une brochure. Le site entier est **sombre** (nuit sur le Rio Negro) et laisse parler les **photos plein cadre**. Peu de texte : des titres énormes en capitales condensées, des chiffres, des kilomètres.
Mots-clés : **fleuve · nuit · cinéma · lenteur · précision**.

## 2. Ce qui la distingue
- Fond nuit partout, jamais de fond blanc.
- Typo condensée en capitales (affiche de batelier), aucun serif dans les titres.
- Une seule respiration claire : la **bande jaune** des garanties et le **bandeau défilant** des noms de fleuves.

## 3. Interdits (anti « look IA »)
Pas de dégradé violet ou bleu, pas de verre dépoli, pas de halo, pas d'ombre portée, pas de bouton pilule, pas de grille de 3 cartes identiques à icône, pas d'emoji, pas de phrase vague.

## 4. Composants
| Composant | Règle |
|---|---|
| Hero | photo plein écran, voile sombre en bas et à gauche, titre 200 px, 3 chiffres sous un filet |
| Bandeau défilant | fond jaune, noms des fleuves en capitales, losanges urucum |
| Affiche circuit | photo plein cadre 4:5, numéro géant en contour, étiquettes (durée, groupe, effort, saison), prix + bouton ; la 2e affiche descend de 120 px |
| Itinéraire | 5 photos 3:4 en escalier, ligne pointillée jaune, km en jaune |
| Mosaïque | 5 photos sur grille de 12 colonnes, espace de 8 px |
| Garanties | bande jaune, 4 chiffres forts (24 h/24, < 3 h, APST, dès 4) |
| Témoignage | photo plein cadre, citation en italique 56 px |
| Formulaire | photo à gauche, panneau encre à droite, choix du circuit en 2 grandes cases (pleines en jaune une fois choisies) |
| Bouton | urucum, capitales espacées, rayon 2 px, monte de 2 px au survol |

## 5. Zoning (tableau du cours)
1. Header transparent sur le hero, devient nuit au défilement · 2. Hero + baseline + chiffres · 3. Circuit 1 | Circuit 2 · 4. « Le bateau, c'est la maison » + itinéraire + mosaïque · 4+1. Garanties + témoignage + formulaire · 5. Footer 4 colonnes.

## 6. Images
Photos réelles (Unsplash, crédits en pied de page) : lumière rasante, eau, bateaux, communautés. Toujours un `alt` descriptif.

## 7. Ton
Vouvoiement, phrases très courtes, des faits (6 cabines, km 62, < 3 h).
