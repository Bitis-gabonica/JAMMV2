// Barre de navigation flottante (4 onglets) — pilule en verre, icônes fines. Script classique (compatible file://).
const ICONS = {
  // Mihrab (niche de prière) — trait fin
  priere: `<svg viewBox="0 0 24 24" fill="none" class="w-[22px] h-[22px]"><path d="M5 21V11C5 6.6 8 3.5 12 3.5C16 3.5 19 6.6 19 11V21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.6 21V12.2C8.6 9.7 10 8.2 12 8.2C14 8.2 15.4 9.7 15.4 12.2V21" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.45"/></svg>`,
  // Mushaf ouvert — trait fin
  coran: `<svg viewBox="0 0 24 24" fill="none" class="w-[22px] h-[22px]"><path d="M12 6.6C10 5.1 7.2 4.3 4.5 4.3V17.7C7.2 17.7 10 18.5 12 19.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 6.6C14 5.1 16.8 4.3 19.5 4.3V17.7C16.8 17.7 14 18.5 12 19.9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="6.6" x2="12" y2="19.9" stroke="currentColor" stroke-width="1.1" opacity="0.45"/></svg>`,
  // Lanterne (lumière qui guide) — trait fin
  guide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" class="w-[22px] h-[22px]"><path d="M9.8 5.1a2.2 2.2 0 0 1 4.4 0"/><path d="M9 7.2h6"/><path d="M8.7 9.4c0-1.1 1.5-2 3.3-2s3.3.9 3.3 2v5.2c0 1.1-1.5 2-3.3 2s-3.3-.9-3.3-2z"/><path d="M10 18.4h4"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>`,
  // Lumière de l'âme — trait fin
  ame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" class="w-[22px] h-[22px]"><circle cx="12" cy="12" r="3.1" stroke-width="1.4"/><g stroke-width="1.4"><line x1="12" y1="3" x2="12" y2="5.1"/><line x1="12" y1="18.9" x2="12" y2="21"/><line x1="3" y1="12" x2="5.1" y2="12"/><line x1="18.9" y1="12" x2="21" y2="12"/><line x1="5.9" y1="5.9" x2="7.4" y2="7.4"/><line x1="16.6" y1="16.6" x2="18.1" y2="18.1"/><line x1="5.9" y1="18.1" x2="7.4" y2="16.6"/><line x1="16.6" y1="7.4" x2="18.1" y2="5.9"/></g></svg>`,
};

const TABS = [
  { id: 'priere', label: 'Prière', href: 'jour.html',  icon: ICONS.priere },
  { id: 'coran',  label: 'Coran',  href: 'coran.html', icon: ICONS.coran },
  { id: 'guide',  label: 'Guide',  href: 'guide.html', icon: ICONS.guide },
  { id: 'ame',    label: 'Âme',    href: 'ame.html',   icon: ICONS.ame },
];

function injectNav(active) {
  const nav = document.createElement('nav');
  nav.className = 'tabbar fixed bottom-5 left-4 right-4 rounded-full border border-white/50 px-6 py-3 z-50';
  nav.innerHTML = `<div class="flex justify-around items-center max-w-sm mx-auto">` + TABS.map(t => {
    const on = t.id === active;
    const guard = t.href === '#' ? 'onclick="event.preventDefault()"' : '';
    const color = on ? 'text-accent-orange' : 'text-deep-brown/60';
    return `<a href="${t.href}" ${guard} class="flex flex-col items-center gap-1 ${color} active:scale-95 transition" aria-label="${t.label}">${t.icon}<span class="text-[9px] font-semibold uppercase tracking-[0.1em]">${t.label}</span></a>`;
  }).join('') + `</div>`;
  document.body.appendChild(nav);
}
