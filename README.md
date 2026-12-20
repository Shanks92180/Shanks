# AFTERVOLT — Dark Frequency
Site vitrine fictif. Node 22+, npm ci, npm run dev. Production: npm run build puis npm run typecheck puis npm start. Importer le dépôt GitHub dans Vercel > Add New Project > Import, framework Next.js, Node 22. Aucun secret ni API requis. Déployer d'abord en preview. Le package-lock.json fixe les versions installées ; conserver ce fichier et utiliser npm ci.

## Personnalisation
app/page.tsx : contenu éditorial ; app/globals.css : couleurs et responsive ; components/Experience.tsx : saveurs, GSAP/ScrollTrigger et Lenis ; components/scene.ts : Three.js et GLB ; public/assets : ressources originales. DESIGN-NOTES.md : provenance et notes de design. Pas de vente ni d'allégations nutritionnelles. Vérifier la marque et les licences avant commercialisation.

## Validation
Compilation Next.js 16 et vérification TypeScript réussies dans l’environnement de développement (Node 24). Tests sur appareil Safari iOS et audit Lighthouse restent à effectuer. Tester les trois boutons, clavier, ancres, reduced motion, WebGL indisponible, iPhone 320/390/430 px et desktop avant publication. La scène 3D est une lévitation simple, pas une simulation physique ni un travelling 3D complet. Le site conserve les rendus statiques en secours. Langue anglaise conformément à la maquette ; traduction française non incluse.
