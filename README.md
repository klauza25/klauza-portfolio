# Portfolio — Klaus Samba

Portfolio multi-pages construit avec **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** et **React Three Fiber** pour les scènes 3D.

## Démarrer

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

## Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Serveur de développement             |
| `npm run build`   | Build de production                  |
| `npm run start`   | Serveur de production                |
| `npm run typecheck` | Vérification des types TypeScript  |

## Pages

- `/` — accueil avec scène 3D (noyau neuronal, orbites, particules)
- `/a-propos` — biographie, identité, chiffres clés
- `/competences` — stack complète + pipeline d'IA agentique
- `/experiences` — frise des quatre expériences professionnelles
- `/projets` — galerie filtrable des cinq projets
- `/projets/[slug]` — cas d'étude détaillé de chaque projet
- `/formation` — parcours académique et formation continue
- `/devis` — tunnel de demande de devis : explication du processus et accès au questionnaire ProjectBrief
- `/contact` — formulaire + coordonnées + accès direct au devis

## Projets présentés

1. **Univers Academy** — suite de gestion de centre de formation (Django, 10 rôles, 782 tests, Google Sheets, PWA) — [alwaysdata](https://universe-academy.alwaysdata.net) · [GitHub](https://github.com/klauza25/universe-academyPro)
2. **ProjectBrief** — questionnaire guidé (Next.js 16, TypeScript, React Hook Form, Zod, Netlify Forms) — [Netlify](https://projectbrief.netlify.app)
3. **ImmoPlus BZ** — gestion immobilière (Django)
4. **Estim For Santé** — patients/consultations (React, Express, MongoDB, Render) — [en ligne](https://estimforsante.onrender.com/)
5. **Capitole School** — gestion scolaire (Django, Tailwind)
6. **Portfolio immersif 3D** — one-page Three.js + GSAP + Lenis
7. **KlausCV** — site CV statique déployé sur [Netlify](https://klauscv.netlify.app)
8. **Robotique éducative** — ateliers Scratch/STEM pour 7-15 ans (YEKOLAB)
9. **Solutech** — fork personnalisé d'Univers Academy — [GitHub](https://github.com/klauza25/solutch-complete)
10. **Portail des cartes professionnelles** — digitalisation MTL Congo, QR cryptographique, PDF CR80 — [en ligne](https://ministerculture.netlify.app)
11. **Big Shop BZ** — marketplace congolaise multi-catégories — [en ligne](https://bigshopbz.netlify.app)
12. **AFAS** — association de formation et d'action sociale — [en ligne](https://afas-association.netlify.app)

Liens sociaux : [GitHub](https://github.com/klauza25) · [LinkedIn](https://linkedin.com/in/klaus-gloire-japhet-samba-a63511216) · [email](mailto:klauzabusiness@gmail.com).

## Administration

L'interface d'administration est disponible sur **`/admin`** (par exemple `http://localhost:3003/admin`).

- Mot de passe par défaut : `klauza2026` — à changer via la variable d'environnement `ADMIN_PASSWORD`.
- Elle permet d'ajouter, modifier et supprimer les **projets**, **compétences** et **expériences**.
- Les données sont enregistrées dans `data/content.json` (créé au premier enregistrement).
- Un mode **JSON brut** permet de coller directement la structure complète.
- Les pages concernées sont rendues côté serveur à chaque requête : les modifications apparaissent sans rebuild.

> ⚠️ Sur Netlify, le système de fichiers des fonctions est en lecture seule et éphémère : l'admin ne peut donc pas écrire `data/content.json` en production. Pour un usage en ligne, remplacez ce stockage par un CMS headless ou une base de données (ou prévoyez un build déclenché après modification). En local / Node, tout fonctionne.

## Personnalisation

Le profil, la formation, les liens sociaux et les valeurs par défaut sont centralisés dans `src/lib/data.ts`.
Le contenu modifiable depuis l'admin est sauvegardé dans `data/content.json`.

## Formulaire de contact

La route `src/app/api/contact/route.ts` valide les données et inclut un honeypot. Elle n'envoie pas encore d'e-mail : branchez votre fournisseur (Resend, SendGrid, Formspree…) au point indiqué, ou utilisez directement un formulaire Netlify comme sur ProjectBrief.

## Déploiement

Compatible avec Vercel, Netlify et tout hébergeur Next.js. La scène 3D est chargée côté client uniquement (`dynamic` avec `ssr: false`) pour éviter les problèmes de rendu serveur.

### Mettre à jour le site existant `klauscv.netlify.app`

Le site actuel a été déployé manuellement (Netlify Drop, fichiers statiques). Pour le remplacer par ce portfolio **sans changer d'URL** :

1. Ouvrir le site **klauscv.netlify.app** dans Netlify.
2. **Site settings → Build & deploy → Repository → Link to Git provider** (ou *Change repository*).
3. Choisir **GitHub** puis le dépôt **`klauza25/klauza-portfolio`**, branche **`main`**.
4. Netlify lit automatiquement `netlify.toml` : `npm run build`, publish `.next`, plugin `@netlify/plugin-nextjs`, Node 22.
5. Cliquer sur **Trigger deploy → Deploy site**.

L'URL `klauscv.netlify.app` reste la même. Ensuite, chaque `git push` sur `main` redéploie automatiquement.

> Si le bouton « Link to Git provider » n'apparaît pas, supprimez l'ancien site Netlify Drop et recréez un site depuis Git avec le dépôt ci-dessus, puis ajoutez le domaine `klauscv.netlify.app` (le nom de site Netlify doit rester `klauscv`).

---

© Samba Klaus Gloire Japhet — `<Klauza Dev/>`
