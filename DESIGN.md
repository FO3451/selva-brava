---
name: SELVA BRAVA — Expéditions fluviales
version: 1.0
colors:
  encre: "#0F2627"        # texte, header, footer, section « À bord »
  fleuve: "#1D4A47"       # tige du logo, fonds de secours des images
  urucum: "#C4471D"       # SEULE couleur d'action (boutons, numéros) — survol #A33914
  jaune-heliconia: "#E3B23C" # accents sur fond sombre, focus clavier
  sable: "#F1EADB"        # fond principal
  sable-2: "#E6DCC7"      # section réassurance
  gris: "#5E6B68"         # libellés secondaires
fonts:
  titres: "Big Shoulders Display, 800, CAPITALES, interlignage 0.92"
  libelles: "Big Shoulders Display, 600, capitales, espacement 0.14–0.2em, 13–16 px"
  texte: "Source Serif 4, 400/600, 17–18 px, interlignage 1.6"
type-scale:
  h1: "64 → 176 px (fluide)"
  h2: "44 → 96 px"
  h3: "32 → 46 px"
  chiffre-cle: "44 px"
spacing:
  max-width: 1280px
  marge-laterale: "20 → 80 px"
  section: "72 → 150 px"
radius: 2px
breakpoints: [1024px, 760px]
---

# SELVA BRAVA — DESIGN.md (rendu A)

## 1. Ambiance
Une affiche de batelier plutôt qu'une brochure. Le fleuve est le fil conducteur : grandes capitales condensées comme les noms peints sur la coque des bateaux régionaux, photos de lumière rasante sur l'eau, ligne pointillée de l'itinéraire avec ses kilomètres.
Mots-clés : **fleuve · lenteur · bois · lumière rasante · précision**.

## 2. Interdits (pour éviter le « look IA »)
- Pas de dégradé violet ou bleu, pas de verre dépoli, pas de halo, pas d'ombre portée.
- Pas de bouton pilule ni de carte arrondie : rayon **2 px maximum**.
- Pas de grille de 3 cartes identiques à icône ronde, pas d'emoji, pas d'icône générique.
- Pas de phrase vague : toujours un chiffre ou un lieu (6 cabines, km 62, 10 jours).
- Les deux circuits sont **décalés en hauteur** (le second descend de 96 px) : jamais de symétrie parfaite.

## 3. Couleurs
Une seule couleur d'action, l'**urucum** (le rouge du roucou, teinture des peuples du fleuve). Le **jaune héliconia** ne sert jamais pour un bouton plein : seulement filets, mots forts sur fond sombre et focus.
Contrastes vérifiés : encre sur sable 14,6:1 · sable sur encre 14,6:1 · blanc sur urucum 4,6:1.

## 4. Typographie
- Titres : Big Shoulders Display 800, toujours en capitales, mot fort en jaune sur fond sombre.
- Libellés (kicker, Durée, Effort…) : Big Shoulders 600, capitales espacées, précédés d'un filet de 42 px.
- Texte : Source Serif 4. Une citation client en italique 24–34 px.

## 5. Composants
| Composant | Règle |
|---|---|
| Bouton principal | fond urucum, texte blanc capitales 17 px, 18 × 28 px, rayon 2 px, monte de 2 px au survol |
| Bouton contour (header) | filet jaune 2 px, devient plein jaune au survol |
| Lien fléché | texte + « → », soulignement jaune 2 px |
| Kicker | filet 42 px + libellé en capitales espacées |
| Fiche circuit | photo 4:3, gros numéro 01/02 qui mord sur la photo, tableau Durée / Groupe / Effort / Saison entre deux filets, prix 44 px + bouton |
| Effort | 4 pastilles ●●○○ en urucum |
| Ligne du fleuve | tracé SVG pointillé jaune + étapes avec km, filet urucum à gauche |
| Champ de formulaire | filet inférieur 2 px, pas de cadre, libellé en capitales au-dessus |

## 6. Zoning de la page d'accueil (tableau du cours)
1. Header / navbar fixe (devient plein au défilement, menu plein écran sur mobile)
2. Hero : photo plein écran + baseline « Remonter l'Amazonie, pas la survoler. » + 3 chiffres clés
3. Circuit 1 | Circuit 2 côte à côte
4. ADN « Le bateau, c'est la maison » + ligne du fleuve
4+1. Réassurance (4 garanties) + avis + formulaire « Recevoir le carnet de route »
5. Footer en 4 colonnes

## 7. Images
Photos réelles uniquement (Unsplash, crédits en pied de page), lumière rasante, eau très présente, légère désaturation (saturate .85). Dossier `img/`.

## 8. Ton
Vouvoiement, phrases courtes, concret. On rassure par les faits (téléphone satellite, évacuation en hydravion, APST), pas par des superlatifs.

## 9. Parcours de conversion
Hero → choix d'un des deux fleuves → « Le bateau, c'est la maison » → garanties + avis → formulaire. Chaque bouton « Demander le carnet » descend au formulaire avec le bon circuit pré-coché.
