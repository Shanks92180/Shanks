# AFTERVOLT — Dark Frequency / Design handoff v0.2

Maquette de validation (site vitrine fictif), pas un site de production. Ouvrir index.html dans un navigateur. Aucun service externe ni police distribuée.

## Livrables
- index.html : maquette responsive HTML/CSS, liens internes actifs, sans animation avancée.
- assets/logo.svg, logo-acid.svg, mark.svg : wordmark et emblème vectoriels, tracés modifiables.
- assets/label-{acid,haze,freeze}.svg : étiquettes vectorielles de concept, non conformes à un BAT industriel ; PNG utilisés comme textures.
- assets/can-{acid,haze,freeze}.glb : modèles géométriques de canettes avec matériau PBR et texture intégrée. Z est l'axe vertical source ; glTF export peut nécessiter un ajustement de l'orientation selon le moteur. Dimensions relatives 0.66 × 1.44 unités ; adapter l'échelle à l'intégration. Géométrie simplifiée des couvercles et languettes.
- assets/can-*.webp / .png : rendus originaux sur fond transparent, générés de façon procédurale. Ce sont des rendus de concept et non des photographies.
- assets/headline.svg, collection.svg, manifesto.svg, closing.svg : titres vectoriels de composition.

## Design tokens
Carbon #0B0D0A / Ice #F4F4ED / Acid #BFFF38 / Haze #FF518E / Freeze #56C8FF / muted #A2A99C.
Desktop: grille 12 colonnes, marge 5vw (max 80px), rythme 8px. Mobile: marge 22px, déroulement vertical.
Titres vectorisés : Noto Sans ExtraCondensed Black (et Black Italic pour logo), détails de packaging : Inter Bold. Maquette HTML : Arial et fallback système; Noto Sans si disponible pour certains titres. Les fichiers de polices ne sont pas inclus. Noto Sans et Inter sont des familles distribuées sous SIL OFL ; conserver les avis de licence lors de la future intégration de leurs fichiers officiels. Sources : https://fonts.google.com/noto/specimen/Noto+Sans et https://rsms.me/inter/ .

## Motion storyboard — à implémenter après validation
1. Hero : 0–0.9s apparition du titre, entrée canette 0.2–1.2s, lumière 0.4–1.2s; pas de loader bloquant. Léger suivi curseur (ordinateur uniquement, max 6°).
2. Macro : ScrollTrigger, zoom 1 → 1.45, rotation 0 → 18°, sans scroll hijacking. Mobile : image statique ou transform léger.
3. Collection : sélection clavier/tactile; changement texture/couleur, transition 450–700ms. Aucun son automatique. Sélecteur réel à intégrer.
4. Manifeste : révélation en deux lignes, 650ms; décor léger sans intercepter les événements.
5. Clôture : entrée des 3 canettes avec décalage 120ms; CTA retour à la collection.
6. Reduced motion : aucun parallaxe, pinning, inertie ni mouvement 3D automatique. Image statique et contenu toujours disponibles. WebGL non disponible : conserver WebP.

## Validation
Captures Chromium : 1440 × 900 et 390 × 844; toutes les images chargées et aucune largeur de page supérieure à celle du viewport à ces deux tailles. Contrôle visuel des deux pages. Ne constitue pas un audit WCAG, Lighthouse, SEO ou un test Safari iOS réel. Maquette non déployée; modèles GLB non testés dans Three.js ou Spline. Pas de boutique ni de composition nutritionnelle réelle.

## Usage
Graphismes, textes et géométrie conçus pour ce projet, sans images de banques externes ni reprise d'un visuel CIAO. Pour commercialisation : vérifier disponibilité du nom/logo, droits applicables et licences de toutes futures dépendances; vérifier conformité étiquetage si boisson réelle. Aucun enregistrement de marque revendiqué. La version actuelle sert à la validation créative; développement Next.js et animations non réalisés.
