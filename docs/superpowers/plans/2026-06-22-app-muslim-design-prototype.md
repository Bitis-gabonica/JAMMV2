# App Muslim — Prototype Design (Phase 1) — Plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire le prototype design complet et cliquable de l'app (les 4 piliers) en HTML/CSS/JS, dans un système de design unifié, avec motion et 3 moments 3D signature.

**Architecture:** Multi-pages HTML statiques (un fichier par écran, comme l'existant), reliées par une **barre de navigation à 5 onglets injectée par JS** (DRY) et un **bouton Refuge flottant** présents partout. Système de design partagé extrait dans `assets/`. Données = placeholders réalistes (pas de vrai backend en Phase 1). 3D via Three.js, illustrations via SVG/Lottie.

**Tech Stack:** HTML5, Tailwind (CDN en Phase 1), JS vanilla (ES modules), Three.js (CDN), Material Symbols, polices Google (Plus Jakarta Sans, Amiri, Scheherazade New, Epilogue).

## Global Constraints

- **Langue de l'UI :** français. Tout le texte visible en français.
- **Palette (verbatim) :** `soft-beige #F9F4F0`, `warm-orange #F3D5B5`, `deep-brown #4A3728`, `accent-orange #E69B5F`, `medium-grey #71717A`.
- **Typographies :** Plus Jakarta Sans (UI), Amiri + Scheherazade New (arabe), Epilogue (titres fins).
- **Esthétique :** minimaliste, épuré, calme par défaut. Motion lent/organique (rythme du souffle). 3D réservée à 4 moments : Refuge, Check-in, Tasbih, Qibla.
- **Navigation :** 5 onglets — `Jour · Coran · ♥ Cœur (centre, accentué) · Dua · Plus`. Bouton **Refuge flottant** sur tous les écrans.
- **Ton du contenu (Pilier 4) :** jamais honte/peur — toujours protection/libération.
- **Contenu = placeholder en Phase 1.** Pas de production de contenu religieux réel ici (validé : ça vient après le design).
- **Offline-friendly de structure** (assets relatifs), mais dépendances CDN tolérées en Phase 1.
- **⚠️ Apostrophes dans les données JS :** dans tous les fichiers `assets/data/*.js`, le texte français doit utiliser l'**apostrophe typographique `’` (U+2019)**, jamais l'apostrophe droite `'`, sinon les chaînes entre guillemets simples casseront (`'l'envie'` est une erreur de syntaxe). Les blocs de code de ce plan emploient `'` par lisibilité — **les remplacer par `’` au moment de la transcription** (ou utiliser des guillemets doubles `"…"`). Idem pour le texte arabe : guillemets doubles.
- **Nettoyage des liens :** après le renommage `code.html → jour.html` (Task 1), vérifier qu'aucun fichier ne référence encore `code.html` (chercher la chaîne et corriger en `jour.html`).

---

## Structure des fichiers

**Existant (à conserver, sera relié à la nouvelle nav) :**
- `code.html` → renommé `jour.html` (écran d'accueil « Jour »)
- `coran.html`, `reader.html`, `dua.html`, `adhkar.html`

**Nouveaux écrans :**
- `coeur.html` — hub émotionnel (check-in + journal + accès maladies)
- `prescription.html` — résultat du check-in
- `refuge.html` — respiration 3D + dhikr (crise)
- `journal.html` — journal du cœur (historique + insight)
- `maladies.html` — liste-diagnostic des maladies du cœur
- `maladie.html` — détail d'une maladie (4 temps)
- `ramadan.html` — suivi Ramadan (d'après `screen.png`)
- `qibla.html` — boussole Qibla plein écran (3D)
- `plus.html` — réglages / infos

**Assets partagés (nouveaux) :**
- `assets/js/tailwind-config.js` — config Tailwind partagée (couleurs, polices)
- `assets/css/app.css` — design system (glass, silhouette mosquée, dégradé, composants nav/refuge)
- `assets/js/nav.js` — composant : injecte la barre 5 onglets + bouton Refuge flottant
- `assets/js/three/refuge-sphere.js` — sphère de respiration 3D
- `assets/js/three/checkin-orb.js` — orbe du cœur 3D (état émotionnel)
- `assets/js/three/qibla-compass.js` — boussole/Kaaba 3D
- `assets/js/three/tasbih-beads.js` — perles 3D
- `assets/data/*.js` — données placeholder (états du cœur, maladies, prescriptions)

**Convention de vérification :** chaque tâche se vérifie en servant le dossier et en ouvrant l'écran dans le navigateur.
Lancer le serveur (une fois) : `python -m http.server 8000` puis ouvrir `http://localhost:8000/<fichier>.html`.

---

### Task 0: Setup projet + dépôt git

**Files:**
- Create: `assets/css/app.css`, `assets/js/tailwind-config.js`, `assets/data/.gitkeep`, `assets/js/three/.gitkeep`
- Create: `.gitignore`

**Interfaces:**
- Produces: dossier `assets/` + serveur local fonctionnel ; base pour toutes les tâches.

- [ ] **Step 1: Initialiser git et l'arborescence**

```bash
cd "c:/Users/theab/Desktop/JAMMM"
git init
printf "node_modules/\n.DS_Store\nThumbs.db\n" > .gitignore
mkdir -p assets/css assets/js/three assets/data
```

- [ ] **Step 2: Créer `assets/js/tailwind-config.js`** (config Tailwind partagée, extraite des fichiers existants)

```js
// Config Tailwind partagée par toutes les pages (Phase 1, CDN).
window.tailwind = window.tailwind || {};
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'soft-beige': '#F9F4F0',
        'warm-orange': '#F3D5B5',
        'deep-brown': '#4A3728',
        'accent-orange': '#E69B5F',
        'medium-grey': '#71717A',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        thin: ['Epilogue', 'sans-serif'],
        serif: ['Amiri', 'serif'],
        uthmani: ['"Scheherazade New"', 'serif'],
      },
    },
  },
};
```

- [ ] **Step 3: Créer `assets/css/app.css`** (design system commun — extrait/normalisé depuis les pages existantes)

```css
@layer base { body { @apply bg-soft-beige text-deep-brown font-sans antialiased; min-height: max(884px, 100dvh); } }
.material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24; }
.bg-main-gradient { background: linear-gradient(180deg, #F3D5B5 0%, #F9F4F0 45%); }
.glass-panel { background: rgba(255,255,255,0.35); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
.glass-floating { background: rgba(255,255,255,0.72); backdrop-filter: blur(24px) saturate(150%); -webkit-backdrop-filter: blur(24px) saturate(150%); }
.mosque-silhouette { mask-image: linear-gradient(to bottom, black 20%, transparent 90%); -webkit-mask-image: linear-gradient(to bottom, black 20%, transparent 90%); opacity: 0.25; }
.custom-scrollbar::-webkit-scrollbar { display: none; } .custom-scrollbar { scrollbar-width: none; }
/* Barre de navigation 5 onglets + bouton Cœur central */
.tabbar { background: rgba(255,255,255,0.72); backdrop-filter: blur(24px) saturate(150%); -webkit-backdrop-filter: blur(24px) saturate(150%); }
.tab-coeur { transform: translateY(-14px); box-shadow: 0 10px 28px -8px rgba(230,155,95,0.55); }
/* Bouton Refuge flottant */
.refuge-fab { box-shadow: 0 10px 30px -8px rgba(74,55,40,0.35); }
@keyframes fade-in { from { opacity:0; transform: translateY(6px);} to {opacity:1; transform: translateY(0);} }
.fade-in { animation: fade-in 400ms cubic-bezier(0.22,1,0.36,1) both; }
```

- [ ] **Step 4: Vérifier que l'existant fonctionne encore**

Run: `python -m http.server 8000` puis ouvrir `http://localhost:8000/code.html`
Expected: l'écran « Jour » s'affiche normalement (rien cassé, on n'a fait qu'ajouter des assets).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "chore: setup projet, git, assets partagés (design system + config tailwind)"
```

---

### Task 1: Barre de navigation 5 onglets + bouton Refuge flottant (composant partagé)

**Files:**
- Create: `assets/js/nav.js`
- Modify: `code.html` → renommer `jour.html` + relier ; `coran.html`, `reader.html`, `dua.html`, `adhkar.html` (remplacer leur `<nav>` en dur par le composant)

**Interfaces:**
- Produces: `injectNav(activeTab)` — `activeTab ∈ {'jour','coran','coeur','dua','plus'}`. Injecte la barre + le bouton Refuge dans `document.body`. Toute page appelle `injectNav('<tab>')` après chargement.

- [ ] **Step 1: Écrire `assets/js/nav.js`**

```js
// Barre de navigation 5 onglets (Cœur central) + bouton Refuge flottant. À inclure sur chaque page.
const TABS = [
  { id: 'jour',  label: 'Jour',  href: 'jour.html',  icon: 'home' },
  { id: 'coran', label: 'Coran', href: 'coran.html', icon: 'auto_stories' },
  { id: 'coeur', label: 'Cœur',  href: 'coeur.html', icon: 'favorite', center: true },
  { id: 'dua',   label: 'Dua',   href: 'dua.html',   icon: 'front_hand' },
  { id: 'plus',  label: 'Plus',  href: 'plus.html',  icon: 'apps' },
];

export function injectNav(active) {
  // Bouton Refuge flottant (urgence émotionnelle)
  const fab = document.createElement('a');
  fab.href = 'refuge.html';
  fab.className = 'refuge-fab fixed right-4 bottom-28 z-[60] w-14 h-14 rounded-full bg-deep-brown text-soft-beige flex items-center justify-center active:scale-95 transition';
  fab.setAttribute('aria-label', 'Refuge — apaisement immédiat');
  fab.innerHTML = `<span class="material-symbols-outlined text-[26px]" style="font-variation-settings:'wght' 250;">spa</span>`;
  document.body.appendChild(fab);

  // Barre du bas
  const nav = document.createElement('nav');
  nav.className = 'tabbar fixed bottom-5 left-4 right-4 rounded-full border border-white/40 px-5 py-3.5 z-50';
  nav.innerHTML = `<div class="flex justify-between items-center max-w-md mx-auto">` + TABS.map(t => {
    const on = t.id === active;
    if (t.center) {
      return `<a href="${t.href}" class="tab-coeur flex flex-col items-center w-14 h-14 rounded-full ${on ? 'bg-accent-orange' : 'bg-accent-orange/90'} text-white justify-center" aria-label="${t.label}">
        <span class="material-symbols-outlined text-[24px]" style="font-variation-settings:'FILL' 1;">${t.icon}</span></a>`;
    }
    return `<a href="${t.href}" class="flex flex-col items-center" aria-label="${t.label}">
      <span class="material-symbols-outlined text-xl ${on ? 'text-accent-orange' : 'text-deep-brown/70'}" style="font-variation-settings:'FILL' ${on ? 1 : 0};">${t.icon}</span>
      <span class="text-[9px] font-semibold mt-1 uppercase tracking-widest ${on ? 'text-accent-orange' : 'text-deep-brown/70'}">${t.label}</span></a>`;
  }).join('') + `</div>`;
  document.body.appendChild(nav);
}
```

- [ ] **Step 2: Renommer l'écran d'accueil et créer le `<head>` partagé**

```bash
git mv code.html jour.html
```
Dans `jour.html` `<head>`, ajouter avant le `tailwind.config` inline (qu'on remplace) :
```html
<script src="assets/js/tailwind-config.js"></script>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link rel="stylesheet" href="assets/css/app.css"/>
```
Supprimer le bloc `tailwind.config = {...}` inline et les styles déjà déplacés dans `app.css`.

- [ ] **Step 3: Remplacer la `<nav>` en dur par le composant, sur les 5 pages existantes**

Dans `jour.html`, `coran.html`, `reader.html`, `dua.html`, `adhkar.html` :
- Supprimer le bloc `<nav>...</nav>` existant.
- Avant `</body>`, ajouter :
```html
<script type="module">
  import { injectNav } from './assets/js/nav.js';
  injectNav('jour'); // adapter par page : 'coran' / 'dua' / etc. (reader → 'coran', adhkar → 'dua')
</script>
```

- [ ] **Step 4: Vérifier la navigation**

Run: ouvrir `http://localhost:8000/jour.html`
Expected à vérifier :
1. La barre du bas affiche 5 onglets, le **Cœur au centre surélevé en orange**.
2. Un **bouton Refuge flottant** (icône `spa`) est visible en bas à droite.
3. Cliquer **Cœur** → va sur `coeur.html` (404 attendu pour l'instant, normal — créé en Task 2).
4. Cliquer **Coran / Dua** → navigue vers les écrans existants, qui affichent aussi la nouvelle barre.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: nav 5 onglets (Cœur central) + bouton Refuge flottant, intégrés aux écrans existants"
```

---

### Task 2: Écran Cœur (hub émotionnel) — `coeur.html`

**Files:**
- Create: `coeur.html`, `assets/data/coeur.js`

**Interfaces:**
- Consumes: `injectNav('coeur')`.
- Produces: `HEART_STATES` (liste des états) exportée par `assets/data/coeur.js`, réutilisée par check-in/prescription/journal.

- [ ] **Step 1: Créer `assets/data/coeur.js`**

```js
// États du cœur (aḥwâl al-qalb) — validés. icon = Material Symbol ; hue = teinte de l'orbe.
export const HEART_STATES = [
  { id: 'anxieux',      label: 'Anxieux',      icon: 'cardiology',   hue: 'agité' },
  { id: 'triste',       label: 'Triste',       icon: 'rainy',        hue: 'sombre' },
  { id: 'colere',       label: 'En colère',    icon: 'mode_heat',    hue: 'rouge' },
  { id: 'perdu',        label: 'Perdu',        icon: 'explore_off',  hue: 'brume' },
  { id: 'vide',         label: 'Vide',         icon: 'blur_on',      hue: 'pâle' },
  { id: 'reconnaissant',label: 'Reconnaissant',icon: 'volunteer_activism', hue: 'doré' },
  { id: 'serein',       label: 'Serein',       icon: 'self_improvement',    hue: 'lumineux' },
];
```

- [ ] **Step 2: Créer `coeur.html`** — structure (réutilise le langage visuel existant : `bg-main-gradient`, `mosque-silhouette`, `glass-panel`)

Sections, de haut en bas :
1. **Header** centré : sur-titre `LE CŒUR`, titre fin (Epilogue) « Comment va ton cœur ? ».
2. **Zone orbe** : un conteneur `#orb` (340×340, centré) — placeholder 2D pour l'instant (cercle dégradé orange doux qui pulse via CSS `@keyframes`). Sera remplacé par la 3D en Task 6.
3. **Grille des états** : les 7 `HEART_STATES` en boutons `glass-panel` arrondis (icône + label). Au clic → `prescription.html?state=<id>`.
4. **Carte « Journal du cœur »** : `glass-panel` avec aperçu (placeholder « 5 jours suivis ») + bouton → `journal.html`.
5. **Carte « Comprendre mon cœur »** : lien → `maladies.html` (entrée du Pilier 4).
6. `injectNav('coeur')` + padding bas `pb-40` pour laisser la place à la barre.

- [ ] **Step 3: Vérifier l'écran Cœur**

Run: ouvrir `http://localhost:8000/coeur.html`
Expected :
1. Orbe placeholder qui pulse doucement, fond dégradé + silhouette mosquée.
2. Les **7 états** s'affichent ; cliquer un état → `prescription.html?state=...` (404 attendu, créé en Task 3).
3. Cartes Journal et « Comprendre mon cœur » présentes et cliquables.
4. Barre de nav avec **Cœur actif**.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: écran Cœur (hub émotionnel) avec check-in 7 états + accès journal/maladies"
```

---

### Task 3: Flux Check-in → Prescription — `prescription.html`

**Files:**
- Create: `prescription.html`, `assets/data/prescriptions.js`

**Interfaces:**
- Consumes: `HEART_STATES` ; paramètre URL `?state=<id>`.
- Produces: `PRESCRIPTIONS[stateId]` → `{ verset, source, dhikr, respiration, sens }` (placeholders).

- [ ] **Step 1: Créer `assets/data/prescriptions.js`** (placeholders réalistes, 7 entrées)

```js
// Prescriptions placeholder — contenu réel curé/validé plus tard. Une entrée par état.
export const PRESCRIPTIONS = {
  anxieux: { titre: 'Reposer son cœur', verset: '« N'est-ce point par l'évocation d'Allah que les cœurs se tranquillisent ? »', source: 'Coran 13:28 (placeholder)', dhikr: 'Ḥasbunâ Llâhu wa niʿma l-wakîl', respiration: true, sens: 'Quand le cœur s'agite, on le ramène à un point fixe : Son nom. Le souffle ralentit, la pensée se pose.' },
  triste: { titre: 'Après la difficulté', verset: '« Car à côté de la difficulté est, certes, une facilité. »', source: 'Coran 94:5 (placeholder)', dhikr: 'Lâ ilâha illâ anta subḥânaka', respiration: true, sens: 'La tristesse n'est pas un mur : c'est un passage. Nommer la peine, puis rappeler que rien ne dure.' },
  colere: { titre: 'Éteindre le feu', verset: '« Ceux qui dominent leur colère et pardonnent aux gens… »', source: 'Coran 3:134 (placeholder)', dhikr: 'Aʿûdhu billâhi mina sh-shayṭâni r-rajîm', respiration: true, sens: 'La colère est un feu ; on s'assoit, on respire, on cherche refuge. Le corps d'abord, le cœur ensuite.' },
  perdu: { titre: 'Retrouver le chemin', verset: '« Guide-nous dans le droit chemin. »', source: 'Coran 1:6 (placeholder)', dhikr: 'Yâ muqallib al-qulûb thabbit qalbî', respiration: false, sens: 'Être perdu, c'est avoir oublié la direction, pas l'avoir perdue. On demande la guidance, simplement.' },
  vide: { titre: 'Remplir le vide', verset: '« Et ton Seigneur ne t'a ni abandonné ni détesté. »', source: 'Coran 93:3 (placeholder)', dhikr: 'SubḥânAllâhi wa biḥamdih', respiration: true, sens: 'Le vide se comble par la présence, pas par la distraction. Un mot répété, et le cœur se réhabite.' },
  reconnaissant: { titre: 'Cultiver la gratitude', verset: '« Si vous êtes reconnaissants, très certainement J'augmenterai [Mes bienfaits]. »', source: 'Coran 14:7 (placeholder)', dhikr: 'Al-ḥamdu lillâh', respiration: false, sens: 'La gratitude ancre le bonheur. Nommer une grâce, la savourer, la rendre.' },
  serein: { titre: 'Garder la quiétude', verset: '« C'est Lui qui a fait descendre la quiétude (sakîna) dans les cœurs des croyants. »', source: 'Coran 48:4 (placeholder)', dhikr: 'Lâ ḥawla wa lâ quwwata illâ billâh', respiration: false, sens: 'La paix se garde comme une flamme : un dhikr léger pour qu'elle ne s'éteigne pas.' },
};
```

- [ ] **Step 2: Créer `prescription.html`** — lit `?state=`, affiche :
1. Header avec retour (`history.back()`) + le `titre` de la prescription.
2. **Carte verset** (`glass-panel`) : texte du verset en serif + `source`.
3. **Le mot de sens** (le pont psycho-spirituel) : bloc citation doux, texte `sens`.
4. **Carte dhikr** : le `dhikr` (translittération) + petit compteur tap (réutiliser l'esprit de `adhkar.html`, version simple).
5. Si `respiration === true` : **bouton « Aller au Refuge »** → `refuge.html`.
6. Bouton **« Noter dans mon journal »** → écrit l'état du jour en `localStorage` (clé `coeur_journal_v1`) puis va sur `journal.html`.
7. `injectNav('coeur')`.

- [ ] **Step 3: Vérifier le flux**

Run: ouvrir `http://localhost:8000/coeur.html`, cliquer « Anxieux »
Expected :
1. `prescription.html?state=anxieux` s'ouvre avec le verset, le mot de sens, le dhikr.
2. Le bouton **« Aller au Refuge »** apparaît (anxieux a `respiration:true`).
3. Tester un état sans respiration (« Reconnaissant ») → pas de bouton Refuge.
4. « Noter dans mon journal » enregistre et redirige vers `journal.html` (404 attendu, créé en Task 4).

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: flux check-in → prescription (verset + mot de sens + dhikr) avec placeholders"
```

---

### Task 4: Journal du cœur — `journal.html`

**Files:**
- Create: `journal.html`

**Interfaces:**
- Consumes: `localStorage['coeur_journal_v1']` (tableau `{date, state}`), `HEART_STATES`.
- Produces: visualisation de l'historique + une « lecture » placeholder du lien pratique↔état.

- [ ] **Step 1: Créer `journal.html`**
1. Header « Journal du cœur ».
2. **Bande des 7 derniers jours** : pour chaque jour, une pastille colorée selon l'état (réutiliser la logique de dates de `screen.png`/Ramadan). Si pas de donnée → pastille vide.
3. **Liste chronologique** des entrées (`date` + label d'état + icône).
4. **Carte « Ce que ton cœur raconte »** : insight placeholder (ex. « Tu te sens plus serein les jours où tu lis le Coran le matin. ») — clairement marqué comme exemple en Phase 1.
5. État vide si aucune entrée (« Ton journal commence aujourd'hui »).
6. `injectNav('coeur')`.

- [ ] **Step 2: Vérifier**

Run: depuis une prescription, cliquer « Noter dans mon journal », puis ouvrir `http://localhost:8000/journal.html`
Expected : l'entrée du jour apparaît dans la bande + la liste ; l'insight placeholder s'affiche ; recharger conserve les données (localStorage).

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: journal du cœur (historique localStorage + insight placeholder)"
```

---

### Task 5: Refuge — respiration 3D + dhikr — `refuge.html`

**Files:**
- Create: `refuge.html`, `assets/js/three/refuge-sphere.js`

**Interfaces:**
- Consumes: Three.js (CDN module).
- Produces: `startRefuge(canvas)` — démarre la sphère qui respire (cycle inspire 4s / pause / expire 6s) et renvoie `{ stop() }`.

- [ ] **Step 1: Écrire `assets/js/three/refuge-sphere.js`**

```js
// Sphère de respiration. Inspire→gonfle, expire→dégonfle. Couleurs de la palette.
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function startRefuge(canvas, onPhase) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100); cam.position.z = 5;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const resize = () => { const s = canvas.clientWidth; renderer.setSize(s, s, false); cam.aspect = 1; cam.updateProjectionMatrix(); };
  const geo = new THREE.IcosahedronGeometry(1, 6);
  const mat = new THREE.MeshStandardMaterial({ color: 0xE69B5F, roughness: 0.35, metalness: 0.0, transparent: true, opacity: 0.92 });
  const orb = new THREE.Mesh(geo, mat); scene.add(orb);
  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const key = new THREE.PointLight(0xffffff, 30); key.position.set(3, 3, 4); scene.add(key);
  resize(); window.addEventListener('resize', resize);

  // Cycle de respiration : 4s inspire, 1s pause, 6s expire (≈ cohérence cardiaque calme)
  const IN = 4000, HOLD = 1000, OUT = 6000, CYCLE = IN + HOLD + OUT;
  let raf, start = null, running = true;
  function ease(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  function frame(now) {
    if (!running) return;
    if (start === null) start = now;
    const t = (now - start) % CYCLE;
    let scale, phase;
    if (t < IN) { scale = 0.8 + 0.5 * ease(t / IN); phase = 'Inspire'; }
    else if (t < IN + HOLD) { scale = 1.3; phase = 'Retiens'; }
    else { scale = 1.3 - 0.5 * ease((t - IN - HOLD) / OUT); phase = 'Expire'; }
    orb.scale.setScalar(scale); orb.rotation.y += 0.0015;
    if (onPhase) onPhase(phase);
    renderer.render(scene, cam); raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return { stop() { running = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); } };
}
```

- [ ] **Step 2: Créer `refuge.html`** — plein écran, minimaliste (fond sombre/doux, peu de texte) :
1. Bouton retour discret en haut.
2. `<canvas id="orb">` centré (la sphère).
3. Sous la sphère : un mot d'instruction (`Inspire / Retiens / Expire`) piloté par `onPhase`.
4. En bas : un **dhikr** discret qui change au rythme du souffle (ex. « SubḥânAllâh » sur l'inspire, « Al-ḥamdu lillâh » sur l'expire) — placeholder.
5. Démarrage : `import { startRefuge }` + `startRefuge(canvas, phase => label.textContent = phase)`.
6. **Pas de barre de nav ici** (espace de crise, sans distraction) — juste le retour.

- [ ] **Step 3: Vérifier le Refuge**

Run: ouvrir `http://localhost:8000/refuge.html`
Expected :
1. Une **sphère 3D orange** apparaît et **gonfle/dégonfle** en boucle douce.
2. Le mot `Inspire → Retiens → Expire` change en rythme.
3. Le dhikr placeholder change avec les phases.
4. Accessible aussi via le **bouton Refuge flottant** depuis n'importe quel écran.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: Refuge — sphère de respiration 3D (Three.js) + dhikr synchronisé"
```

---

### Task 6: Orbe du cœur 3D sur le Check-in (`coeur.html`)

**Files:**
- Create: `assets/js/three/checkin-orb.js`
- Modify: `coeur.html` (remplacer l'orbe placeholder 2D)

**Interfaces:**
- Produces: `mountOrb(canvas)` → `{ setState(stateId) }` — change couleur/agitation de l'orbe selon l'état survolé/sélectionné.

- [ ] **Step 1: Écrire `assets/js/three/checkin-orb.js`**

```js
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
// Orbe vivant : l'état module la couleur et l'agitation (displacement via bruit simple sur la rotation/scale).
const MOODS = {
  anxieux:{c:0xC98B6B,agit:0.012}, triste:{c:0x8FA6B8,agit:0.004}, colere:{c:0xD06A4F,agit:0.02},
  perdu:{c:0xB9AFA3,agit:0.008}, vide:{c:0xCFC6BC,agit:0.002}, reconnaissant:{c:0xE6B566,agit:0.006},
  serein:{c:0xE69B5F,agit:0.002},
};
export function mountOrb(canvas) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(45,1,0.1,100); cam.position.z = 4.2;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  const resize = () => { const s = canvas.clientWidth; renderer.setSize(s,s,false); };
  const mat = new THREE.MeshStandardMaterial({ color: 0xE69B5F, roughness:0.4, transparent:true, opacity:0.9 });
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 5), mat); scene.add(orb);
  scene.add(new THREE.AmbientLight(0xffffff,0.8));
  const k = new THREE.PointLight(0xffffff,25); k.position.set(2,3,4); scene.add(k);
  let agit = 0.003; resize(); window.addEventListener('resize', resize);
  (function loop(){ orb.rotation.y += 0.003 + agit; orb.rotation.x += agit*0.5; renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setState(id){ const m = MOODS[id]; if(!m) return; mat.color.setHex(m.c); agit = m.agit; } };
}
```

- [ ] **Step 2: Brancher dans `coeur.html`** — remplacer le placeholder par `<canvas id="orb">` ; au survol/clic d'un état, appeler `orb.setState(id)`.

- [ ] **Step 3: Vérifier**

Run: ouvrir `http://localhost:8000/coeur.html`
Expected : l'orbe 3D s'affiche ; survoler/cliquer « En colère » → l'orbe devient plus rouge et plus agité ; « Serein » → orange calme et lent.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: orbe du cœur 3D réactif à l'état émotionnel sur le check-in"
```

---

### Task 7: Interdits / maladies du cœur — `maladies.html` + `maladie.html`

**Files:**
- Create: `maladies.html`, `maladie.html`, `assets/data/maladies.js`

**Interfaces:**
- Produces: `MALADIES` (tableau `{ id, nom, arabe, illustration, ceQueCest, statut, source, pourquoi, sortie }`) — placeholders.

- [ ] **Step 1: Créer `assets/data/maladies.js`** (8 entrées placeholder, ton protection/libération)

```js
// Maladies du cœur (amrâḍ al-qulûb). Contenu placeholder — validation savante plus tard.
// illustration = id d'une illustration SVG inline simple (voile, chaîne, miroir, feu…).
export const MALADIES = [
  { id:'ghiba', nom:'La médisance', arabe:'الغيبة', illustration:'voile',
    ceQueCest:'Parler d'un absent d'une manière qu'il détesterait.',
    statut:'Interdit (ḥarâm).', source:'Coran 49:12 (placeholder)',
    pourquoi:'Empoisonne tes liens, nourrit la culpabilité et la méfiance, agite le cœur en permanence.',
    sortie:'Le silence qui protège, ou parler EN BIEN. Demander pardon, couvrir au lieu de dévoiler.' },
  { id:'hasad', nom:'L'envie', arabe:'الحسد', illustration:'feu',
    ceQueCest:'Désirer que le bien d'autrui disparaisse.',
    statut:'Maladie du cœur à combattre.', source:'Coran 113:5 (placeholder)',
    pourquoi:'Te vole ta propre vie à regarder celle des autres ; jamais rassasié, jamais en paix.',
    sortie:'Faire des duas POUR la personne. Voir ce que tu as déjà. La gratitude éteint l'envie.' },
  { id:'kibr', nom:'L'orgueil', arabe:'الكبر', illustration:'miroir',
    ceQueCest:'Rejeter la vérité et mépriser les gens.',
    statut:'Grave maladie du cœur.', source:'Sahih Muslim 91 (placeholder)',
    pourquoi:'T'isole, te coupe des autres et de la vérité, durcit le cœur.',
    sortie:'Se rappeler son origine et sa fin. Servir, écouter, remercier.' },
  { id:'dunya', nom:'L'attachement au monde', arabe:'حب الدنيا', illustration:'chaine',
    ceQueCest:'Quand l'écran, les biens, la validation prennent toute la place.',
    statut:'Voile du cœur.', source:'Coran 57:20 (placeholder)',
    pourquoi:'Comparaison permanente, quête de validation, attention fragmentée, vide qui se creuse.',
    sortie:'Des temps sans écran. Se rappeler la vraie destination. Donner.' },
  { id:'regard', nom:'Le regard', arabe:'غض البصر', illustration:'oeil',
    ceQueCest:'Laisser le regard se poser sur l'interdit.',
    statut:'À baisser (Coran 24:30).', source:'Coran 24:30 (placeholder)',
    pourquoi:'Agitation, perte de présence, le cœur jamais tranquille.',
    sortie:'Baisser le regard libère. Ce que tu ne nourris pas s'apaise.' },
  { id:'intox', nom:'Les intoxicants', arabe:'الخمر', illustration:'goutte',
    ceQueCest:'Tout ce qui voile la raison.',
    statut:'Interdit (ḥarâm).', source:'Coran 5:90 (placeholder)',
    pourquoi:'Une fuite qui approfondit le vide, perte de la maîtrise de soi.',
    sortie:'Affronter l'émotion au lieu de la fuir. Le Refuge, le dhikr, un proche.' },
  { id:'mensonge', nom:'Le mensonge', arabe:'الكذب', illustration:'masque',
    ceQueCest:'Dire le contraire de la vérité.',
    statut:'Interdit (ḥarâm).', source:'Sahih al-Bukhari 6094 (placeholder)',
    pourquoi:'Charge mentale, fragmentation intérieure, perte de confiance en soi.',
    sortie:'La vérité allège. Un mot vrai répare ce que mille excuses n'effacent pas.' },
  { id:'ghadab', nom:'La colère', arabe:'الغضب', illustration:'flamme',
    ceQueCest:'Quand la colère te gouverne au lieu que tu la gouvernes.',
    statut:'À maîtriser (Hadith : « Ne te mets pas en colère »).', source:'Sahih al-Bukhari 6116 (placeholder)',
    pourquoi:'Te gouverne au lieu d'être gouvernée ; regrets, ruptures.',
    sortie:'S'asseoir, faire le ta'awwudh, boire de l'eau, se taire. Aller au Refuge.' },
];
```

- [ ] **Step 2: Créer `maladies.html`** (liste-diagnostic) : grille/liste de cartes `glass-panel`, chacune = illustration SVG simple + `nom` + `arabe` + une phrase de `pourquoi` tronquée. Clic → `maladie.html?id=<id>`. Header « Comprendre mon cœur ». `injectNav('coeur')`.

- [ ] **Step 3: Créer `maladie.html`** (détail, **les 4 temps**) : lit `?id=`, affiche dans l'ordre, chacun dans son bloc visuel distinct :
1. **Ce que c'est** (`ceQueCest`) + illustration.
2. **Le statut** (`statut` + `source`).
3. **Pourquoi ça t'abîme** (`pourquoi`) — bloc mis en valeur (c'est le cœur du module).
4. **La sortie** (`sortie`) — bloc accent-orange, ton libérateur ; si pertinent, bouton → `refuge.html` ou dhikr.
Header retour. `injectNav('coeur')`.

- [ ] **Step 4: Vérifier**

Run: ouvrir `http://localhost:8000/maladies.html` (ou via la carte « Comprendre mon cœur » du Cœur)
Expected :
1. Les 8 maladies s'affichent avec illustration + nom + arabe.
2. Cliquer « La médisance » → `maladie.html?id=ghiba` montre les **4 temps** dans l'ordre.
3. Le bloc « Pourquoi ça t'abîme » est visuellement le plus fort ; le bloc « La sortie » est en orange, ton positif.
4. Le ton reste protecteur (aucune formulation honte/peur).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: module interdits/maladies du cœur — liste-diagnostic + détail 4 temps (placeholders)"
```

---

### Task 8: Écran Ramadan — `ramadan.html`

**Files:**
- Create: `ramadan.html`

**Interfaces:**
- Consumes: `injectNav('jour')` (le Ramadan est rattaché au pilier pratique / Jour).

- [ ] **Step 1: Créer `ramadan.html`** d'après `screen.png` :
1. Header « Ramadan Kareem » + lieu (Dakar, Sénégal) + cloche.
2. **Bande des jours** (LUN 07 … VEN 11), jour actif en orange.
3. **Carte « J'ai jeûné aujourd'hui »** : grand bouton check + compteur `12 / 30 JOURS`.
4. **Carte « Temps de prière »** : Suhur 05:42 (Fin de repas) | Iftar 19:14 (Rupture).
5. **Carte « Nafila du jour »** : liste 5 rakaats (Fatiha + sourate), 3/5 cochés.
6. **Citation/Hadith** en serif italique (bloc déjà présent dans le design).
7. `injectNav('jour')`.
Réutiliser strictement les composants visuels existants (glass-panel, date-circle, etc.).

- [ ] **Step 2: Vérifier**

Run: ouvrir `http://localhost:8000/ramadan.html`
Expected : l'écran reproduit fidèlement `screen.png`, avec la nouvelle barre de nav et le bouton Refuge. Cocher « J'ai jeûné » bascule l'état visuel.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: écran Ramadan (jeûne, suhur/iftar, nafila) d'après la maquette"
```

---

### Task 9: Qibla plein écran + boussole 3D — `qibla.html`

**Files:**
- Create: `qibla.html`, `assets/js/three/qibla-compass.js`

**Interfaces:**
- Produces: `mountQibla(canvas)` → `{ setHeading(deg) }` — oriente la Kaaba/aiguille 3D.

- [ ] **Step 1: Écrire `assets/js/three/qibla-compass.js`** — une boussole 3D simple : un disque + une flèche/Kaaba stylisée qui tourne selon `setHeading`. (Capteur réel = Phase 2 ; ici, slider/auto-rotation de démo.)

```js
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
export function mountQibla(canvas) {
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(50,1,0.1,100); cam.position.set(0,2.6,2.6); cam.lookAt(0,0,0);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
  const resize=()=>{const s=canvas.clientWidth; renderer.setSize(s,s,false);};
  scene.add(new THREE.AmbientLight(0xffffff,0.9));
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,0.06,64), new THREE.MeshStandardMaterial({color:0xF3D5B5}));
  scene.add(disk);
  const needle = new THREE.Group();
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.12,0.6,16), new THREE.MeshStandardMaterial({color:0xE69B5F})); arrow.rotation.x=Math.PI/2; arrow.position.z=-0.5;
  const kaaba = new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,0.3), new THREE.MeshStandardMaterial({color:0x4A3728})); kaaba.position.set(0,0.2,-0.7);
  needle.add(arrow,kaaba); scene.add(needle);
  resize(); window.addEventListener('resize',resize);
  (function loop(){ renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setHeading(deg){ needle.rotation.y = -deg*Math.PI/180; } };
}
```

- [ ] **Step 2: Créer `qibla.html`** : header « Qibla · 67° », `<canvas>` centré, sous-texte « Oriente-toi vers La Mecque ». Démo : auto-rotation lente ou slider qui appelle `setHeading`. `injectNav('plus')`.

- [ ] **Step 3: Vérifier**

Run: ouvrir `http://localhost:8000/qibla.html`
Expected : une boussole 3D (disque + flèche orange + petite Kaaba) s'affiche et s'oriente ; l'angle « 67° » est lisible.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: écran Qibla plein écran avec boussole/Kaaba 3D (démo)"
```

---

### Task 10: Écran Plus / Réglages — `plus.html`

**Files:**
- Create: `plus.html`

- [ ] **Step 1: Créer `plus.html`** — liste de réglages/raccourcis en cartes `glass-panel` :
1. Raccourcis : **Adhkar** (`adhkar.html`), **Qibla** (`qibla.html`), **Ramadan** (`ramadan.html`).
2. Réglages placeholder (non fonctionnels en Phase 1) : Rappels de prière, Récitateur par défaut, Langue, Thème.
3. **Bloc éthique** (important) : carte « L'app t'accompagne, elle ne remplace pas un soignant. En cas de détresse, parle à un proche ou un professionnel. »
4. À propos / version.
5. `injectNav('plus')`.

- [ ] **Step 2: Vérifier**

Run: ouvrir `http://localhost:8000/plus.html`
Expected : les raccourcis mènent aux bons écrans ; le **bloc éthique** est présent et lisible ; nav avec Plus actif.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: écran Plus/Réglages + bloc garde-fou éthique"
```

---

### Task 11: Tasbih 3D sur Adhkar (`adhkar.html`)

**Files:**
- Create: `assets/js/three/tasbih-beads.js`
- Modify: `adhkar.html` (option : remplacer l'anneau de perles 2D par la version 3D)

**Interfaces:**
- Produces: `mountTasbih(canvas, target)` → `{ setCount(n), onTap(cb) }` — perles 3D, la perle courante avance au tap.

- [ ] **Step 1: Écrire `assets/js/three/tasbih-beads.js`** — un anneau de `target` perles 3D ; `setCount(n)` colore les n premières en `accent-orange`, les autres en neutre ; tap sur le canvas = `onTap`.

```js
import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
export function mountTasbih(canvas, target) {
  const scene=new THREE.Scene(); const cam=new THREE.PerspectiveCamera(45,1,0.1,100); cam.position.z=5;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  const resize=()=>{const s=canvas.clientWidth; renderer.setSize(s,s,false);};
  scene.add(new THREE.AmbientLight(0xffffff,0.85)); const k=new THREE.PointLight(0xffffff,20); k.position.set(2,3,4); scene.add(k);
  const beads=[]; const R=1.8;
  for(let i=0;i<target;i++){ const a=(i/target)*Math.PI*2 - Math.PI/2;
    const m=new THREE.Mesh(new THREE.SphereGeometry(0.12,24,24), new THREE.MeshStandardMaterial({color:0xCFC3B6, roughness:0.5}));
    m.position.set(Math.cos(a)*R, Math.sin(a)*R, 0); beads.push(m); scene.add(m); }
  resize(); window.addEventListener('resize',resize);
  let cbs=[]; canvas.addEventListener('click',()=>cbs.forEach(c=>c()));
  (function loop(){ scene.rotation.z+=0.0008; renderer.render(scene,cam); requestAnimationFrame(loop); })();
  return { setCount(n){ beads.forEach((b,i)=> b.material.color.setHex(i<n?0xE69B5F:0xCFC3B6)); }, onTap(cb){ cbs.push(cb); } };
}
```

- [ ] **Step 2: Brancher dans `adhkar.html`** (en option, derrière l'anneau existant) : monter `mountTasbih` sur un canvas, synchroniser `setCount` avec le compteur existant, et `onTap` → incrémente.

- [ ] **Step 3: Vérifier**

Run: ouvrir `http://localhost:8000/adhkar.html`
Expected : un anneau de perles 3D s'affiche ; taper avance le compteur et colore la perle suivante en orange ; le reste de l'écran adhkar fonctionne comme avant.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: tasbih 3D (perles Three.js) branché sur l'écran adhkar"
```

---

### Task 12: Passe de cohérence finale (design unifié)

**Files:**
- Modify: tous les écrans (revue visuelle)

- [ ] **Step 1: Revue de cohérence** — ouvrir chaque écran et vérifier :
1. Même fond (`bg-main-gradient` + silhouette mosquée), mêmes polices, mêmes rayons/glass.
2. La **barre 5 onglets** et le **bouton Refuge flottant** présents partout (sauf Refuge lui-même).
3. L'onglet actif est correct sur chaque page.
4. Le `pb-*` du contenu laisse la place à la barre partout (rien masqué).
5. Tous les liens de nav fonctionnent (aucun 404).

- [ ] **Step 2: Corriger** les écarts trouvés (espacements, onglet actif, liens).

- [ ] **Step 3: Vérification globale**

Run: parcourir tout le flux : `jour → coran → reader → coeur → (état) → prescription → refuge → journal → maladies → maladie → ramadan → qibla → plus → adhkar`
Expected : navigation fluide, cohérence visuelle, 3 moments 3D actifs (refuge, check-in orbe, qibla, tasbih), aucun lien mort.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "polish: passe de cohérence design sur tous les écrans du prototype"
```

---

## Notes de fin de Phase 1
- **Données réelles, persistance robuste, géoloc des prières, audio téléchargeable, capteurs réels (boussole/orientation), empaquetage Capacitor** = Phases 2 & 3 (hors de ce plan, par décision « juste design d'abord »).
- À la transition vers le natif : **embarquer les dépendances localement** (Tailwind compilé, polices, Three.js) pour le vrai offline.
- **Contenu religieux** (prescriptions, maladies, versets) : actuellement **placeholder** — à remplacer par du contenu **curé et validé** avant toute publication.
