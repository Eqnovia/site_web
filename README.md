# ⚡ Eqnovia — Site vitrine

Site vitrine d'Eqnovia : solaire, stockage d'énergie et électricité industrielle.
Le site est en **français** (racine) et en **anglais** (`/en/`).

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178c6?logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-natif-1572b6)

---

## 🚀 Démarrage rapide

### Prérequis

- Node.js **20.19** ou plus récent.
- npm.

### Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Copier les réglages (facultatif, des valeurs par défaut existent)
cp .env.example .env

# 3. Lancer le serveur de développement
npm run dev
```

Le site s'ouvre sur `http://localhost:5173`.

---

## 🧰 Scripts

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le serveur de développement. |
| `npm run build` | Vérifie les types, puis crée le site de production dans `dist/`. |
| `npm run preview` | Affiche le site de production localement. |
| `npm run typecheck` | Vérifie seulement les types, sans construire. |

---

## ⚙️ Réglages

Tous les réglages sont facultatifs. Copiez `.env.example` en `.env` et remplissez ce dont vous avez besoin.

| Variable | Valeur par défaut | Rôle |
| --- | --- | --- |
| `VITE_WHATSAPP_NUMBER` | `212661285981` | Numéro WhatsApp, chiffres seuls. Utilisé par le bouton flottant et le formulaire. |
| `VITE_CONTACT_EMAIL` | `rbayed@eqnovia.ma` | Adresse qui reçoit les demandes du formulaire. |
| `VITE_DEMO` | *(vide)* | `1` = mode démonstration : le formulaire n'envoie rien et un repère s'affiche. |

> ⚠️ Ne mettez jamais de mot de passe dans `.env`. Toute variable `VITE_` est visible dans le site publié.

---

## 📄 Pages

Les pages s'ouvrent par l'ancre de l'adresse (`#...`).

| Ancre | Page |
| --- | --- |
| *(aucune)* ou `#accueil` | Accueil |
| `#solutions` | Solutions (dont `#residentiel` et `#stockage`) |
| `#utility` | Utility |
| `#electricite` | Électricité industrielle |
| `#exploitation` | Exploitation et maintenance |
| `#realisations` | Réalisations |

Sections de l'accueil accessibles par ancre : `#references`, `#film`, `#chiffres`, `#contact`.

---

## 🗂️ Structure du projet

```text
.
├── index.html            # Page française
├── en/
│   └── index.html        # Page anglaise
├── public/               # Fichiers statiques (images, vidéos, favicon, sitemap)
├── src/
│   ├── App.tsx           # Assemblage général (pages, en-tête, pied, bouton WhatsApp)
│   ├── main.tsx          # Point d'entrée React
│   ├── components/       # Composants réutilisables
│   │   └── contact/      # Champs et étapes du formulaire
│   ├── pages/            # Une page par métier
│   ├── sections/home/    # Blocs de la page d'accueil
│   ├── data/             # Contenu (projets, villes, médias, contacts)
│   ├── locales/          # Textes français et anglais
│   ├── hooks/            # Navigation, détection d'écran, apparition au défilement
│   ├── services/         # Envoi des demandes (WhatsApp, e-mail)
│   └── styles/           # Feuilles CSS (variables, composants, pages…)
├── .env.example          # Modèle de réglages
└── vite.config.ts        # Configuration Vite (deux points d'entrée : fr et en)
```

---

## 🌍 Langues

- Les textes sont dans `src/locales/`. Le type de la langue est déduit de `fr.ts`.
- Quand vous ajoutez une clé dans `fr.ts`, ajoutez la même clé dans `en.ts`.
- La page anglaise est `en/index.html`. Vite construit les deux versions.

---

## 📤 Publication

```bash
npm run build
```

Le dossier `dist/` contient le site complet. Il utilise des chemins relatifs : vous pouvez le déposer à la racine d'un domaine ou dans un sous-dossier.

Le sitemap se trouve dans `public/sitemap.xml` (adresse `https://www.eqnovia.ma/`).
