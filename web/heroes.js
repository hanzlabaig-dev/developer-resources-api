// Original mascots, one per skill level.
const HEROES = {
  beginner: { name: 'Pixel Fox', rank: 'Recruit', color: '#ffb020',
    art: '<path d="M10 8l14 12h16L54 8l-4 28-18 20-18-20z" fill="#ffb020"/><path d="M14 36l18 20 18-20-12 4-6 8-6-8z" fill="#fff"/><path d="M20 30h7v5h-7zm17 0h7v5h-7z" fill="#111"/>' },
  intermediate: { name: 'Cipher Owl', rank: 'Agent', color: '#22d3ee',
    art: '<path d="M12 8l12 7h16l12-7v34L32 58 12 42z" fill="#22d3ee"/><circle cx="23" cy="28" r="9" fill="#fff"/><circle cx="41" cy="28" r="9" fill="#fff"/><circle cx="23" cy="28" r="4" fill="#111"/><circle cx="41" cy="28" r="4" fill="#111"/><path d="M27 39h10l-5 8z" fill="#ffb020"/>' },
  advanced: { name: 'Kernel Bear', rank: 'Legend', color: '#a78bfa',
    art: '<circle cx="15" cy="17" r="9" fill="#a78bfa"/><circle cx="49" cy="17" r="9" fill="#a78bfa"/><circle cx="32" cy="34" r="23" fill="#a78bfa"/><ellipse cx="32" cy="43" rx="12" ry="10" fill="#fff"/><path d="M28 38h8l-4 5zM20 27h7v5h-7zm17 0h7v5h-7z" fill="#111"/>' },
};
const heroSvg = (level, size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">${HEROES[level].art}</svg>`;
