# App Muslim — « L'intersection psychologie × religion × liberté intérieure »

**Date :** 2026-06-22
**Statut :** Conception validée (brainstorming) — en attente de relecture utilisateur
**Nom de travail :** JAMMM (à finaliser)

---

## 1. Vision & positionnement

Une application musulmane qui se tient à **l'intersection de la psychologie, de la religion et de la liberté intérieure**.

La plupart des apps islamiques *mesurent la pratique* (« as-tu prié ? »). Celle-ci ajoute une question que personne ne pose : **« comment va ton cœur ? »** — et elle y répond avec la tradition.

La « liberté intérieure » est définie ici comme **apaisement émotionnel** : se libérer de l'anxiété, du stress, des ruminations, en faisant de la pratique (dhikr, prière, Coran) un **ancrage psychologique** concret — un retour à la **sakîna** (la quiétude du cœur). La religion reste pleinement adoration sincère ; elle devient aussi un outil de régulation émotionnelle.

**Racine identitaire :** ancrage soufi / Mouride (Dakar, Sénégal). Le fil conducteur est la **tazkiyah** — la purification du cœur.

**Promesse en une phrase :** *Pratiquer pour apaiser le cœur, et apaiser le cœur pour se libérer.*

---

## 2. Les 4 piliers (carte fonctionnelle validée)

### 🕌 Pilier 1 — La pratique religieuse *(base, déjà prototypée)*
- **Prières du jour** — heures réelles par géolocalisation (calcul local, hors-ligne), suivi des 5 prières persistant, rappels (adhan / notifications).
- **Coran** — texte complet hors-ligne, lecteur verset par verset, traduction FR + translittération, audio des récitateurs téléchargeable pour écoute sans réseau, reprise de lecture, favoris.
- **Adhkar / Tasbih** — compteur à perles, adhkar du matin/soir.
- **Duas** — invocations par situation, marquage « accompli », thème du jour.
- **Qibla** — boussole vers La Mecque (capteur, hors-ligne).
- **Ramadan / Jeûne** — suivi du jeûne, suhur/iftar, nafila du jour.

### 🫀 Pilier 2 — Le Cœur émotionnel *(la signature, nouveau)*
La boucle complète :
- **A. Le check-in du cœur** — « Comment va ton cœur aujourd'hui ? ». L'utilisateur choisit son état, formulé en **états du cœur (aḥwâl al-qalb)** et non en jargon clinique. Rapide, doux, quotidien ou à la demande.
- **B. La prescription du cœur** — selon l'état, une réponse spirituelle **précise** : verset / dua / dhikr / respiration, accompagné d'**un mot de sens** (le pont psycho-spirituel : *pourquoi* ça apaise).
- **C. Le Refuge** — espace de crise accessible **instantanément** : flux guidé **respiration rythmée + dhikr synchronisé + verset apaisant**, plein écran, pour redescendre le système nerveux en 2-3 min.
- **D. Le Journal du cœur** — trace des états dans le temps ; révèle le **lien entre pratique et état intérieur** (« les jours de dhikr du matin, ton cœur est plus serein »). L'apaisement par la lucidité.

### 🪶 Pilier 3 — Le fil qui relie tout *(transversal)*
- **Offline-first réel** — tout le contenu embarqué, fonctionne sans réseau.
- **Gamification recadrée** — les niveaux « Murid » / streaks existent ; à orienter vers la **constance et la sincérité**, jamais la performance anxieuse (sous peine de trahir « l'apaisement »).
- **Identité Mouride / soufie** assumée — la *tazkiyah* comme fil.
- **Garde-fou éthique** — l'app *accompagne*, ne *remplace pas* un soin. En cas de détresse réelle, orienter vers de l'aide humaine.

### ⛓️‍💥 Pilier 4 — Les limites qui libèrent *(les interdits & leur sagesse, nouveau)*
> **Ton imposé : jamais la honte ni la peur. Toujours la protection et la libération.** L'interdit comme barrière qui protège le cœur.

Cadre par les **maladies du cœur (amrâḍ al-qulûb)** de la tradition. Chaque entrée en **4 temps** :
1. **Ce que c'est** — nommé sans jugement.
2. **Le statut** — la règle islamique + source (Coran/Sunna).
3. **Le POURQUOI — le mal réel sur *toi*** *(cœur du module)* : effet sur le cœur, le mental, la paix, les relations.
4. **La sortie** — l'alternative qui libère, le remède (dhikr, changement, dua).

Entrées de départ : ghîba (médisance), ḥasad (envie), kibr (orgueil), attachement excessif à la dunya / écran / réseaux, le regard, intoxicants, mensonge, colère non maîtrisée (ghaḍab).

**Branchement :** le module se connecte au Pilier 2 — un check-in « en colère » ou « jaloux » peut mener au diagnostic *et* au remède.

---

## 3. Direction artistique & motion (validée)

**Philosophie :** *minimaliste · moderne · épuré.* Le vide et le silence dominent l'écran. Le mouvement **sert l'apaisement** — lent, organique, respirant, jamais agité.

**Dosage retenu : 3D sur les moments clés uniquement.**
- **3D interactive (Three.js) — 4-5 moments forts seulement :**
  - **Le Refuge** → une **sphère qui respire** (gonfle/dégonfle) sur laquelle caler le souffle. *Moment 3D signature.*
  - **Le Check-in** → un **cœur / orbe 3D vivant** dont couleur et mouvement reflètent l'état (anxieux = agité/sombre ; serein = lumineux/lent).
  - **Le Tasbih (Adhkar)** → **perles 3D** défilables au doigt.
  - **La Qibla** → **boussole / Kaaba 3D** qui pivote avec le téléphone.
- **Illustrations dessinées animées (SVG + Lottie) — partout, mais légères :** chaque maladie du cœur illustrée, états vides, transitions, moments de prière (aube/crépuscule), onboarding, prescriptions.
- **Motion (micro-interactions) :** parallaxe douce de la silhouette de mosquée, glassmorphism réactif, fondus, transitions de page fluides, haptique — courbes lentes (rythme du souffle).

**Système de design (réutilise l'existant) :**
- Couleurs : `soft-beige #F9F4F0`, `warm-orange #F3D5B5`, `deep-brown #4A3728`, `accent-orange #E69B5F`, `medium-grey #71717A`.
- Typographies : **Plus Jakarta Sans** (UI), **Amiri** / **Scheherazade New** (arabe), **Epilogue** (titres fins).
- Motifs : panneaux glassmorphism, silhouette de mosquée en filigrane, dégradé de fond, icônes Material Symbols Outlined.

---

## 4. Architecture & navigation (validée)

**Barre du bas — 5 onglets, le Cœur au centre et mis en avant :**

```
  Jour    Coran    [ ♥ CŒUR ]    Dua    Plus
   🌙      📖       (centre)      🤲     ⋯
```

- **Jour** — tableau de bord pratique (prières, dhikr, qibla, Ramadan en saison). → `code.html`
- **Coran** — liste + lecteur. → `coran.html` / `reader.html`
- **♥ Cœur** *(centre, accentué)* — **hub émotionnel** : check-in → prescription → journal, **+ les interdits / maladies du cœur**.
- **Dua** — invocations (+ Adhkar accessible depuis là). → `dua.html` / `adhkar.html`
- **Plus** — réglages/infos, Qibla plein écran, etc.

**Le Refuge** = **bouton flottant permanent** (urgence émotionnelle), accessible depuis tous les écrans.

---

## 5. Périmètre & séquencement

### Phase 1 — **Prototype HTML/CSS/JS complet** *(le premier livrable, décision utilisateur : « d'abord tous les écrans en HTML/CSS »)*
Construire **toute l'app, cliquable**, dans le système de design unifié, avec motion + les 3-4 moments 3D. Données locales/mock là où le réel n'est pas prêt.

Écrans :
- **Déjà faits (à intégrer à la nouvelle nav + polir) :** Jour, Coran (liste), Lecteur, Dua, Adhkar.
- **Nouveaux — Pilier 1 :** Ramadan (depuis `screen.png`), Qibla plein écran, Plus/Réglages.
- **Nouveaux — Pilier 2 (Cœur) :** Check-in, Prescription, Refuge, Journal.
- **Nouveaux — Pilier 4 :** Liste-diagnostic des maladies du cœur, Détail (4 temps).
- **Transversal :** nouvelle barre à 5 onglets + bouton Cœur central + bouton Refuge flottant, appliqués partout.

### Phase 2 — **Données réelles & persistance offline**
Heures de prière calculées localement (géoloc), Coran/contenu en JSON embarqué, persistance (localStorage → puis stockage natif), journal du cœur stocké localement.

### Phase 3 — **Empaquetage natif (Capacitor)**
Wrap iOS + Android, plugins natifs (géoloc, notifications, capteurs boussole, fichiers pour audio téléchargeable), bundling des dépendances (Tailwind compilé, polices locales, Three.js / Lottie locaux), publication stores.

> **Note de transition :** en Phase 1 les dépendances peuvent rester en CDN (rapidité de prototypage) ; en Phase 3 elles doivent être **embarquées localement** pour le vrai offline.

---

## 6. Modèle émotionnel du check-in *(validé)*

États retenus (aḥwâl al-qalb) : **anxieux, triste, en colère, perdu/égaré, vide, reconnaissant, serein.**

Chaque état → une **prescription** (exemples indicatifs, à valider par une source fiable) :
- **Anxieux** → versets sur le *tawakkul*, dhikr « ḥasbunâ Llâh », respiration au Refuge.
- **Triste** → sourate Ash-Sharh, dhikr de consolation.
- **En colère** → le *ta'awwudh*, geste physique (s'asseoir, eau), adhkar d'apaisement ; lien vers maladie « ghaḍab ».
- **Reconnaissant** → versets de la *shukr*, dhikr de louange.

---

## 7. Données, contenu & éthique

> **Priorité actuelle : le DESIGN d'abord.** On construit les écrans avec du contenu de remplacement (placeholder) réaliste. La production du contenu religieux réel et sa validation interviennent **après le design**.

- **Source du contenu religieux (principe validé) :** s'appuyer sur des recueils établis (ex. Coran, Ḥiṣn al-Muslim pour les adhkar/duas, hadiths sourcés). **Le mapping émotion → remède et le module des interdits doivent être validés par une personne qualifiée** avant publication — ne rien inventer ni générer par IA.
- **Garde-fou santé mentale :** mention claire que l'app accompagne et ne remplace pas un professionnel ; orientation vers de l'aide humaine en cas de détresse.
- **Confidentialité :** le journal du cœur est **intime** — données stockées **localement**, jamais envoyées sans consentement explicite.

---

## 8. Hors-périmètre (YAGNI, pour l'instant)
- Communauté / réseau social, comptes en ligne, synchronisation cloud.
- Mosquées proches, conférences audio, cours structurés.
- Multi-langue (l'app démarre en **français**).
- IA générative pour les prescriptions (le mapping est **curé**, pas généré, pour la fiabilité religieuse).

---

## 9. Découpage en sous-projets (chaque bloc → son plan d'implémentation)
1. **Fondation design + navigation** : système de design partagé, barre 5 onglets, bouton Cœur central, bouton Refuge flottant, intégration aux 5 écrans existants.
2. **Le Cœur** : Check-in → Prescription → Journal (+ orbe 3D du check-in).
3. **Le Refuge** : sphère de respiration 3D + dhikr synchronisé.
4. **Les interdits / maladies du cœur** : liste-diagnostic + détail 4 temps + illustrations.
5. **Écrans Pilier 1 manquants** : Ramadan, Qibla 3D, Plus/Réglages.

*(Phase 1 = blocs 1→5 en HTML/CSS/JS. Phases 2-3 ensuite.)*
