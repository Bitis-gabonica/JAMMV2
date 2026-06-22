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
