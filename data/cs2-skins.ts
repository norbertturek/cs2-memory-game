export interface CS2Skin {
  id: string
  name: string
  weapon: string
  rarity: 'Consumer' | 'Industrial' | 'Mil-Spec' | 'Restricted' | 'Classified' | 'Covert' | 'Knife'
  gradientFrom: string
  gradientTo: string
  imagePath: string
}

export const rarityColors = {
  Consumer: { from: '#b0c3d9', to: '#8bb4d9' },
  Industrial: { from: '#5e98d9', to: '#4b83c4' },
  'Mil-Spec': { from: '#4b69ff', to: '#3d5acc' },
  Restricted: { from: '#8847ff', to: '#7038d4' },
  Classified: { from: '#d32ce6', to: '#b923cc' },
  Covert: { from: '#eb4b4b', to: '#d63031' },
  Knife: { from: '#e4ae39', to: '#f39c12' }
}

export const cs2Skins: CS2Skin[] = [
  // AK-47 Skins
  {
    id: 'ak47-redline',
    name: 'Redline',
    weapon: 'AK-47',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/ak47-redline.png'
  },
  {
    id: 'ak47-vulcan',
    name: 'Vulcan',
    weapon: 'AK-47',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/ak47-vulcan.png'
  },
  {
    id: 'ak47-asiimov',
    name: 'Asiimov',
    weapon: 'AK-47',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/ak47-asiimov.webp'
  },
  {
    id: 'ak47-bloodsport',
    name: 'Bloodsport',
    weapon: 'AK-47',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/ak47-bloodsport.webp'
  },
  {
    id: 'ak47-fire-serpent',
    name: 'Fire Serpent',
    weapon: 'AK-47',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/ak47-fire-serpent.png'
  },
  {
    id: 'ak47-blue-laminate',
    name: 'Blue Laminate',
    weapon: 'AK-47',
    rarity: 'Restricted',
    gradientFrom: rarityColors.Restricted.from,
    gradientTo: rarityColors.Restricted.to,
    imagePath: '/cs2-skins/ak47-blue-laminate.png'
  },

  // M4A4 Skins
  {
    id: 'm4a4-howl',
    name: 'Howl',
    weapon: 'M4A4',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/m4a4-howl.webp'
  },
  {
    id: 'm4a4-asiimov',
    name: 'Asiimov',
    weapon: 'M4A4',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/m4a4-asiimov.webp'
  },
  {
    id: 'm4a4-desolate-space',
    name: 'Desolate Space',
    weapon: 'M4A4',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/m4a4-desolate-space.webp'
  },
  {
    id: 'm4a4-dragon-king',
    name: 'Dragon King',
    weapon: 'M4A4',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/m4a4-dragon-king.webp'
  },

  // AWP Skins
  {
    id: 'awp-dragon-lore',
    name: 'Dragon Lore',
    weapon: 'AWP',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/awp-dragon-lore.png'
  },
  {
    id: 'awp-asiimov',
    name: 'Asiimov',
    weapon: 'AWP',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/awp-asiimov.png'
  },
  {
    id: 'awp-hyper-beast',
    name: 'Hyper Beast',
    weapon: 'AWP',
    rarity: 'Covert',
    gradientFrom: rarityColors.Covert.from,
    gradientTo: rarityColors.Covert.to,
    imagePath: '/cs2-skins/awp-hyper-beast.webp'
  },
  {
    id: 'awp-lightning-strike',
    name: 'Lightning Strike',
    weapon: 'AWP',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/awp-lightning-strike.webp'
  },

  // Glock Skins
  {
    id: 'glock-fade',
    name: 'Fade',
    weapon: 'Glock-18',
    rarity: 'Restricted',
    gradientFrom: rarityColors.Restricted.from,
    gradientTo: rarityColors.Restricted.to,
    imagePath: '/cs2-skins/glock-fade.png'
  },
  {
    id: 'glock-water-elemental',
    name: 'Water Elemental',
    weapon: 'Glock-18',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/glock-water-elemental.png'
  },

  // USP-S Skins
  {
    id: 'usp-kill-confirmed',
    name: 'Kill Confirmed',
    weapon: 'USP-S',
    rarity: 'Classified',
    gradientFrom: rarityColors.Classified.from,
    gradientTo: rarityColors.Classified.to,
    imagePath: '/cs2-skins/usp-kill-confirmed.png'
  },
  {
    id: 'usp-orion',
    name: 'Orion',
    weapon: 'USP-S',
    rarity: 'Restricted',
    gradientFrom: rarityColors.Restricted.from,
    gradientTo: rarityColors.Restricted.to,
    imagePath: '/cs2-skins/usp-orion.webp'
  },

  // Knife Skins
  {
    id: 'karambit-fade',
    name: 'Fade',
    weapon: 'Karambit',
    rarity: 'Knife',
    gradientFrom: rarityColors.Knife.from,
    gradientTo: rarityColors.Knife.to,
    imagePath: '/cs2-skins/karambit-fade.webp'
  },
  {
    id: 'bayonet-doppler',
    name: 'Doppler',
    weapon: 'Bayonet',
    rarity: 'Knife',
    gradientFrom: rarityColors.Knife.from,
    gradientTo: rarityColors.Knife.to,
    imagePath: '/cs2-skins/bayonet-doppler.webp'
  }
]
