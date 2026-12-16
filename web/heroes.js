// One hero per skill level. Sprites and sound: web/assets/CREDITS.md (CC0).
const HEROES = {
  beginner: { name: 'Code Ranger', rank: 'Recruit', art: '__ranger.png__' },
  intermediate: { name: 'Byte Wizard', rank: 'Agent', art: '__wizard.png__' },
  advanced: { name: 'Kernel Knight', rank: 'Legend', art: '__knight.png__' },
};
const GEM = '__gem.png__';
const SOUND = '__level_up.ogg__';
const heroImg = (level, size) =>
  `<img src="${HEROES[level].art}" width="${size}" height="${size}" alt="" style="image-rendering:pixelated">`;
