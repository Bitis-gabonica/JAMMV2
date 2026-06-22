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
