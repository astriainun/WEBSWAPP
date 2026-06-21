export type ItemCategory = 'organik' | 'anorganik' | 'b3';

export interface TrashItem {
  id: string;
  name: string;
  category: ItemCategory;
  model?: string;
  scale?: number;
  color?: string; // Fallback color
  shape?: 'box' | 'cylinder' | 'sphere' | 'capsule'; // Fallback primitive
}

function createItemBase(name: string, category: ItemCategory, forceId?: string): TrashItem {
  const id = forceId || name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  
  // Assign rough fallback properties based on keywords so the default rendering in DraggableItem looks somewhat varied
  let shape: 'box' | 'cylinder' | 'sphere' | 'capsule' = 'box';
  let color = '#ffffff';

  if (category === 'organik') {
    color = ['#4ade80', '#22c55e', '#86efac', '#b45309', '#fcd34d'][Math.floor(Math.random() * 5)];
    shape = ['sphere', 'capsule', 'box'][Math.floor(Math.random() * 3)] as any;
  } else if (category === 'anorganik') {
    color = ['#93c5fd', '#3b82f6', '#fde047', '#eab308', '#d1d5db', '#14b8a6', '#f43f5e'][Math.floor(Math.random() * 7)];
    if (name.toLowerCase().includes('botol') || name.toLowerCase().includes('kaleng') || name.toLowerCase().includes('gelas')) shape = 'cylinder';
    else if (name.toLowerCase().includes('kardus') || name.toLowerCase().includes('kotak')) shape = 'box';
    else shape = ['cylinder', 'box', 'sphere'][Math.floor(Math.random() * 3)] as any;
  } else {
    color = ['#ef4444', '#dc2626', '#b91c1c', '#f87171', '#4ade80', '#3b82f6'][Math.floor(Math.random() * 6)];
    if (name.toLowerCase().includes('baterai') || name.toLowerCase().includes('botol') || name.toLowerCase().includes('kaleng')) shape = 'cylinder';
    else if (name.toLowerCase().includes('bohlam')) shape = 'sphere';
    else shape = 'box';
  }

  return { id, name, category, shape, color };
}

const organikItems = [
  'Kulit pisang', 'Ampas kopi', 'Daun Kering', 'Sisa Nasi basi', 'Kulit sisa Sayur (bonggol sawi)', 
  'Kulit sisa Sayur (kulit wortel)', 'Kulit Telur', 'Kulit Jeruk', 'Ampas Teh', 'Ranting Kecil', 
  'Duri ikan', 'Tulang ayam sisa makan', 'buah busuk', 'apel busuk', 'mangga busuk', 
  'Rumput sisa cabutan', 'Bunga layu', 'Biji-bijian sisa', 'biji mangga', 'biji rambutan', 
  'Biji semangka', 'Biji pepaya', 'sisa kulit kacang', 'Daun pisang sisa bungkus lemper', 
  'Serutan pensil kayu', 'tusuk sate bekas cilok', 'Kulit kuaci', 'Sisa roti tawar basi', 
  'Potongan kuku bekas', 'Potongan rambut rontok', 'daun bekas', 'Sisa ubi rebus'
].map(n => createItemBase(n, 'organik'));

const anorganikItems = [
  'Botol Plastik Air Mineral Bekas', 'Sedotan Plastik Bekas', 'Kantong kresek Belanja Bekas', 
  'Cup Plastik Bekas', 'Ember Plastik Bekas', 'Galon Air Mineral Bekas', 
  'Bungkus Snack Makanan Ringan Bekas', 'Gelas plastik bekas', 'Kardus bekas', 'Karton bekas', 
  'kertas bekas', 'Tisu kering bekas', 'paperbag (tas kertas) bekas', 'majalah bekas', 
  'koran bekas', 'nota belanja kertas bekas', 'sendok plastik bekas', 'garpu plastik patah', 
  'Gayung pecah', 'Buku tulis bekas', 'Kaleng soda bekas', 'Kaleng susu kental manis bekas', 
  'Kaleng sarden bekas', 'Kaleng kornet bekas', 'Botol kaca bekas sirup', 'Botol kaca kecap', 
  'Pecahan piring', 'pecahan gelas kaca', 'Kotak Styrofoam bekas makanan', 
  'Kain perca (sisa potongan baju)', 'Karet gelang putus', 'Spons cuci piring rusak', 
  'Sisa double tip bekas', 'Selotip bekas', 'Bungkus permen kecil', 'Bungkus es krim', 
  'stik es krim bekas', 'Tutup botol plastik minuman', 'Pulpen mati', 'Spidol habis tinta', 
  'Sisa penghapus karet bekas', 'Sampul buku plastik robek', 'Kotak susu UHT bekas', 
  'Kemasan saset minuman serbuk bekas', 'Penggaris plastik patah', 'tutup pulpen bekas', 
  'Kertas origami bekas', 'Rautan pensil plastik pecah', 'Plastisin bekas', 'Karet rambut patah', 
  'Jepitan rambut plastik patah', 'sedotan kecil bengkok', 'Kok bulu tangkis bekas', 
  'Bola sepak plastik pecah', 'Balon karet pecah', 'Mainan layangan rusak', 'Sisa stiker rusak', 
  'Jas hujan plastik robek', 'Pecahan kelereng'
].map(n => createItemBase(n, 'anorganik'));

const b3Items = [
  'Sisa cat air', 'Sisa cat minyak tembok', 'Cat minyak sisa', 
  'Botol bekas racun tikus dan serangga', 'termometer kaca merkuri pecah', 
  'Botol bekas cairan pembersih toilet', 'lampu bohlam bekas', 'minyak gas bekas', 
  'Cairan Aki bekas', 'Botol sisa Cat kuku', 'minyak jelantah bekas', 
  'Baterai bekas jam dinding', 'Baterai bekas mainan kecil', 'Kaleng semprotan obat nyamuk', 
  'Obat-obatan kedaluwarsa', 'Sirup penurun panas basi', 'Kabel charger putus', 'Kabel roll rusak', 
  'HP rusak', 'Remote TV rusak', 'Sisa lem cair kuat', 'Kaleng parfum semprot bekas', 
  'Tinta printer bekas', 'Botol bekas hand sanitizer', 'Botol bekas pemutih pakaian', 
  'Botol Tipe-X', 'Korek api gas bekas', 'Botol plastik bekas lem bekas', 'Sisa kapur barus', 
  'Kepingan CD/DVD bekas', 'Kabel headset putus', 'Baterai kancing atau pipih', 
  'Botol lotion anti nyamuk bekas', 'bungkus obat luar'
].map(n => createItemBase(n, 'b3'));

// Preserve specific IDs that have custom 3D models in DraggableItem.tsx
const specificIds = ['kulit-pisang', 'ampas-kopi', 'daun-kering', 'nasi-basi', 'kulit-jeruk', 'botol-plastik', 'sedotan', 'kresek', 'kardus', 'kaleng-soda', 'baterai-bekas', 'cat-minyak', 'bohlam', 'obat-nyamuk'];

// Replace specific elements in generated arrays if they match, or just append the predefined ones to ensure they appear
export const ITEMS: TrashItem[] = [
  createItemBase('Kulit Pisang', 'organik', 'kulit-pisang'),
  createItemBase('Ampas Kopi', 'organik', 'ampas-kopi'),
  createItemBase('Daun Kering', 'organik', 'daun-kering'),
  createItemBase('Sisa Nasi basi', 'organik', 'nasi-basi'),
  createItemBase('Kulit Jeruk', 'organik', 'kulit-jeruk'),
  createItemBase('Botol Plastik Air Mineral Bekas', 'anorganik', 'botol-plastik'),
  createItemBase('Sedotan Plastik Bekas', 'anorganik', 'sedotan'),
  createItemBase('Kantong kresek Belanja Bekas', 'anorganik', 'kresek'),
  createItemBase('Kardus bekas', 'anorganik', 'kardus'),
  createItemBase('Kaleng soda bekas', 'anorganik', 'kaleng-soda'),
  createItemBase('Baterai bekas', 'b3', 'baterai-bekas'),
  createItemBase('Sisa cat minyak tembok', 'b3', 'cat-minyak'),
  createItemBase('Lampu bohlam bekas', 'b3', 'bohlam'),
  createItemBase('Kaleng semprotan obat nyamuk', 'b3', 'obat-nyamuk'),
  ...organikItems.filter(i => !specificIds.includes(i.id)),
  ...anorganikItems.filter(i => !specificIds.includes(i.id)),
  ...b3Items.filter(i => !specificIds.includes(i.id))
];

export const getItemsForLevel = (level: number, count: number): TrashItem[] => {
  let pool = ITEMS.filter(i => i.category !== 'b3');
  if (level >= 4) {
    pool = ITEMS;
  }
  
  const result: TrashItem[] = [];
  for(let i=0; i<count; i++) {
    result.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  return result;
};
