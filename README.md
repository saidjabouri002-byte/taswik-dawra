# التسويق من الفهم إلى التطبيق — Taswiq Bebasata

Landing page arabe RTL de la formation d’Omar Al-Asbali. Nouveau projet indépendant du site hôtelier.

## Démarrage

```sh
npm ci
npm run dev
```

Aperçu : http://localhost:3100

```sh
npm run lint
npm run build
npm start
```

## Contenu et design

Le contenu arabe définitif fourni le 16 novembre 2026 est réparti entre `app/page.tsx` et `lib/content.ts`. Les 14 sections du brief comprennent la navigation, 12 sections de contenu, et le pied de page. Aucun tarif, témoignage, diplôme ou résultat commercial n’est inventé.

Référence : https://heyretro.io/ — captures réelles desktop et mobile dans `research/`. Palette crème, surfaces blanches, bordeaux #551C43. Maquettes originales en HTML/CSS. Police IBM Plex Sans Arabic via next/font. Motion respecte prefers-reduced-motion. Portrait réel fourni par le client, détouré avec transparence et enregistré dans `public/omar-cutout.png`.

## Inscription

La page ne contient aucun formulaire, seulement des boutons d’inscription. Leur lien unique se règle dans `lib/subscribe.ts` (`subscribeUrl`). Tant qu’il est vide, les boutons mènent à la section finale de la page.

## Validation

- `npm run lint`
- `npm run build`
- Aperçu démarré : `node tests/check-layout.mjs` (Chrome installé requis).
- Largeurs : 320, 375, 390, 414, 768, 1024 et 1440 px.
- Menu mobile, FAQ, boutons d’inscription et réduction des animations vérifiés.
- Captures desktop/mobile enregistrées dans `research/`.

## Hébergement

Projet Next.js App Router : déployer sur un hébergement compatible Next.js. Ajouter le domaine définitif aux métadonnées canonical/OG et au sitemap une fois connu.
