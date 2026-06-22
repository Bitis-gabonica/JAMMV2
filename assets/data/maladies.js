// Maladies du cœur (amrâḍ al-qulûb). Contenu placeholder — validation savante plus tard.
// illustration = id d'une illustration SVG inline simple.
// IMPORTANT: toutes les apostrophes françaises sont typographiques (U+2019 ') pour éviter les erreurs de syntaxe JS.

export const MALADIES = [
  { id: 'ghiba', nom: 'La médisance', arabe: "الغيبة", illustration: 'voile',
    ceQueCest: "Parler d'un absent d'une manière qu'il détesterait.",
    statut: 'Interdit (ḥarâm).', source: 'Coran 49:12 (placeholder)',
    pourquoi: 'Empoisonne tes liens, nourrit la culpabilité et la méfiance, agite le cœur en permanence.',
    sortie: 'Le silence qui protège, ou parler EN BIEN. Demander pardon, couvrir au lieu de dévoiler.' },

  { id: 'hasad', nom: 'L’envie', arabe: "الحسد", illustration: 'feu',
    ceQueCest: "Désirer que le bien d’autrui disparaisse.",
    statut: 'Maladie du cœur à combattre.', source: 'Coran 113:5 (placeholder)',
    pourquoi: "Te vole ta propre vie à regarder celle des autres ; jamais rassasié, jamais en paix.",
    sortie: "Faire des duas POUR la personne. Voir ce que tu as déjà. La gratitude éteint l’envie." },

  { id: 'kibr', nom: 'L’orgueil', arabe: "الكبر", illustration: 'miroir',
    ceQueCest: 'Rejeter la vérité et mépriser les gens.',
    statut: 'Grave maladie du cœur.', source: 'Sahih Muslim 91 (placeholder)',
    pourquoi: "T’isole, te coupe des autres et de la vérité, durcit le cœur.",
    sortie: "Se rappeler son origine et sa fin. Servir, écouter, remercier." },

  { id: 'dunya', nom: 'L’attachement au monde', arabe: "حب الدنيا", illustration: 'chaine',
    ceQueCest: "Quand l’écran, les biens, la validation prennent toute la place.",
    statut: 'Voile du cœur.', source: 'Coran 57:20 (placeholder)',
    pourquoi: "Comparaison permanente, quête de validation, attention fragmentée, vide qui se creuse.",
    sortie: "Des temps sans écran. Se rappeler la vraie destination. Donner." },

  { id: 'regard', nom: 'Le regard', arabe: "غض البصر", illustration: 'oeil',
    ceQueCest: "Laisser le regard se poser sur l’interdit.",
    statut: 'À baisser (Coran 24:30).', source: 'Coran 24:30 (placeholder)',
    pourquoi: "Agitation, perte de présence, le cœur jamais tranquille.",
    sortie: "Baisser le regard libère. Ce que tu ne nourris pas s’apaise." },

  { id: 'intox', nom: 'Les intoxicants', arabe: "الخمر", illustration: 'goutte',
    ceQueCest: 'Tout ce qui voile la raison.',
    statut: 'Interdit (ḥarâm).', source: 'Coran 5:90 (placeholder)',
    pourquoi: "Une fuite qui approfondit le vide, perte de la maîtrise de soi.",
    sortie: "Affronter l’émotion au lieu de la fuir. Le Refuge, le dhikr, un proche." },

  { id: 'mensonge', nom: 'Le mensonge', arabe: "الكذب", illustration: 'masque',
    ceQueCest: 'Dire le contraire de la vérité.',
    statut: 'Interdit (ḥarâm).', source: 'Sahih al-Bukhari 6094 (placeholder)',
    pourquoi: 'Charge mentale, fragmentation intérieure, perte de confiance en soi.',
    sortie: "La vérité allège. Un mot vrai répare ce que mille excuses n’effacent pas." },

  { id: 'ghadab', nom: 'La colère', arabe: "الغضب", illustration: 'flamme',
    ceQueCest: 'Quand la colère te gouverne au lieu que tu la gouvernes.',
    statut: "À maîtriser (Hadith : « Ne te mets pas en colère »).", source: 'Sahih al-Bukhari 6116 (placeholder)',
    pourquoi: "Te gouverne au lieu d’être gouvernée ; regrets, ruptures.",
    sortie: "S’asseoir, faire le taʼawwudh, boire de l’eau, se taire. Aller au Refuge." },
];

/**
 * illustrationSVG(id) — retourne un SVG inline minimaliste en line-art
 * pour chaque illustration id. Palette : stroke #4A3728 / #E69B5F.
 */
export function illustrationSVG(id) {
  const base = 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  const s = (content, extra = '') =>
    `<svg ${base} ${extra} class="w-full h-full">${content}</svg>`;

  switch (id) {
    case 'voile':
      // Un voile / drapé ondulé — médisance qui voile la vérité
      return s(`
        <path d="M10 20 Q20 12 32 18 Q44 24 54 16" stroke="#4A3728" stroke-width="1.5"/>
        <path d="M10 28 Q20 20 32 26 Q44 32 54 24" stroke="#4A3728" stroke-width="1.5"/>
        <path d="M10 36 Q20 28 32 34 Q44 40 54 32" stroke="#E69B5F" stroke-width="1.2"/>
        <path d="M10 44 Q20 36 32 42 Q44 48 54 40" stroke="#4A3728" stroke-width="1" opacity="0.5"/>
      `);

    case 'feu':
      // Flamme — envie / jalousie qui brûle
      return s(`
        <path d="M32 52 C20 52 14 42 16 32 C18 22 24 18 26 24 C27 14 30 10 32 12 C34 10 37 14 38 24 C40 18 46 22 48 32 C50 42 44 52 32 52 Z" stroke="#E69B5F" stroke-width="1.5"/>
        <path d="M32 46 C26 46 22 40 24 34 C26 28 30 28 32 34 C34 28 38 30 40 36 C42 42 38 46 32 46 Z" stroke="#4A3728" stroke-width="1.2"/>
      `);

    case 'miroir':
      // Miroir ovale — orgueil qui se contemple
      return s(`
        <ellipse cx="32" cy="26" rx="14" ry="18" stroke="#4A3728" stroke-width="1.5"/>
        <ellipse cx="32" cy="26" rx="10" ry="14" stroke="#E69B5F" stroke-width="1" opacity="0.6"/>
        <line x1="32" y1="44" x2="32" y2="52" stroke="#4A3728" stroke-width="1.5"/>
        <line x1="24" y1="52" x2="40" y2="52" stroke="#4A3728" stroke-width="1.5"/>
      `);

    case 'chaine':
      // Chaîne — attachement au monde
      return s(`
        <circle cx="18" cy="32" r="7" stroke="#4A3728" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="7" stroke="#4A3728" stroke-width="1.5"/>
        <circle cx="46" cy="32" r="7" stroke="#4A3728" stroke-width="1.5"/>
        <line x1="25" y1="32" x2="25" y2="32" stroke="#4A3728" stroke-width="1.5"/>
        <path d="M25 28 Q28 24 25 36" stroke="#E69B5F" stroke-width="1" opacity="0.5"/>
        <path d="M39 28 Q42 24 39 36" stroke="#E69B5F" stroke-width="1" opacity="0.5"/>
      `);

    case 'oeil':
      // Œil — le regard
      return s(`
        <path d="M8 32 Q20 16 32 16 Q44 16 56 32 Q44 48 32 48 Q20 48 8 32 Z" stroke="#4A3728" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="8" stroke="#4A3728" stroke-width="1.5"/>
        <circle cx="32" cy="32" r="3" fill="#E69B5F" stroke="none"/>
        <path d="M8 32 Q20 16 32 16" stroke="#E69B5F" stroke-width="1" opacity="0.5"/>
      `);

    case 'goutte':
      // Goutte — intoxicants / ce qui voile la raison
      return s(`
        <path d="M32 12 C32 12 18 28 18 38 C18 46 24 52 32 52 C40 52 46 46 46 38 C46 28 32 12 32 12 Z" stroke="#4A3728" stroke-width="1.5"/>
        <path d="M26 42 Q30 46 36 44" stroke="#E69B5F" stroke-width="1.2"/>
        <circle cx="38" cy="24" r="2" fill="#E69B5F" opacity="0.5" stroke="none"/>
      `);

    case 'masque':
      // Masque — mensonge / la face cachée
      return s(`
        <path d="M14 20 Q14 44 32 52 Q50 44 50 20 Q42 12 32 12 Q22 12 14 20 Z" stroke="#4A3728" stroke-width="1.5"/>
        <ellipse cx="24" cy="30" rx="5" ry="6" stroke="#E69B5F" stroke-width="1.2"/>
        <ellipse cx="40" cy="30" rx="5" ry="6" stroke="#E69B5F" stroke-width="1.2"/>
        <path d="M26 42 Q32 46 38 42" stroke="#4A3728" stroke-width="1.2"/>
      `);

    case 'flamme':
      // Flamme vive — colère / ghadab
      return s(`
        <path d="M32 54 C22 54 16 46 18 36 C20 24 28 16 30 22 C30 14 34 10 36 16 C38 10 44 18 44 28 C48 20 50 26 48 36 C46 46 42 54 32 54 Z" stroke="#E69B5F" stroke-width="1.5"/>
        <path d="M32 46 C28 46 26 40 28 36 C30 32 32 32 32 38 C32 32 36 34 36 40 C36 44 34 46 32 46 Z" stroke="#4A3728" stroke-width="1.2"/>
      `);

    default:
      // Glyph générique — cœur simple
      return s(`
        <path d="M32 48 L14 30 C10 26 10 18 18 16 C24 14 28 18 32 22 C36 18 40 14 46 16 C54 18 54 26 50 30 Z" stroke="#4A3728" stroke-width="1.5"/>
      `);
  }
}
