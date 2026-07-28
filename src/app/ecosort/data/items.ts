export type ItemCategory = "organik" | "anorganik" | "b3";

export interface TrashItem {
  id: string;
  name: string;
  category: ItemCategory;
  emoji: string;
}

function createItemBase(
  name: string,
  category: ItemCategory,
  emoji: string,
): TrashItem {
  const id =
    name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  return { id, name, category, emoji };
}

const organikItemsData = [
  { text: "Kulit pisang", emoji: "🍌" },
  { text: "Ampas kopi", emoji: "☕" },
  { text: "Daun Kering", emoji: "🍂" },
  { text: "Sisa Nasi basi", emoji: "🍚" },
  { text: "Kulit sisa Sayur", emoji: "🥬" },
  { text: "Kulit Telur", emoji: "🥚" },
  { text: "Kulit Jeruk", emoji: "🍊" },
  { text: "Ampas Teh", emoji: "🍵" },
  { text: "Ranting Kecil", emoji: "🌿" },
  { text: "Duri ikan", emoji: "🐟" },
  { text: "Tulang ayam", emoji: "🍗" },
  { text: "Buah busuk", emoji: "🍎" },
  { text: "Rumput sisa cabutan", emoji: "🌱" },
  { text: "Bunga layu", emoji: "🥀" },
  { text: "Biji-bijian sisa", emoji: "🌰" },
  { text: "Sisa kulit kacang", emoji: "🥜" },
  { text: "Daun pisang", emoji: "🍃" },
  { text: "Kulit kuaci", emoji: "🌻" },
  { text: "Sisa roti tawar basi", emoji: "🍞" },
  { text: "Daun bekas", emoji: "🍠" },
];

const anorganikItemsData = [
  { text: "Botol Plastik Bekas", emoji: "🧴" },
  { text: "Kantong kresek", emoji: "🛍️" },
  { text: "Ember Plastik Bekas", emoji: "🪣" },
  { text: "Bungkus Snack", emoji: "🍟" },
  { text: "Kardus bekas", emoji: "📄" },
  { text: "Paperbag", emoji: "🧾" },
  { text: "Gelas plastik", emoji: "🍴" },
  { text: "Gayung pecah", emoji: "🚿" },
  { text: "Buku tulis bekas", emoji: "📓" },
  { text: "Kaleng minuman", emoji: "🥫" },
  { text: "Botol kaca", emoji: "🍾" },
  { text: "Pecahan piring", emoji: "🍽️" },
  { text: "Kotak Styrofoam", emoji: "🥡" },
  { text: "Kain perca", emoji: "👗" },
  { text: "Karet gelang", emoji: "🧽" },
  { text: "Sisa double tip", emoji: "📼" },
  { text: "Bungkus permen", emoji: "🍬" },
  { text: "Pulpen mati", emoji: "🖊️" },
  { text: "Sampul buku", emoji: "📘" },
  { text: "Kotak susu UHT", emoji: "🧃" },
  { text: "Penggaris", emoji: "📏" },
  { text: "Balon plastik pecah", emoji: "⚽" },
  { text: "Jas hujan robek", emoji: "🧥" },
  { text: "Pecahan kelereng", emoji: "🎱" },
];

const b3ItemsData = [
  { text: "Sisa cat", emoji: "🎨" },
  { text: "Botol racun tikus", emoji: "☠️" },
  { text: "Termometer kaca merkuri", emoji: "🌡️" },
  { text: "Botol pembersih toilet", emoji: "🚽" },
  { text: "Lampu bohlam bekas", emoji: "💡" },
  { text: "Minyak gas", emoji: "⛽" },
  { text: "Cairan Aki bekas", emoji: "🚗" },
  { text: "Baterai bekas", emoji: "🔋" },
  { text: "Kaleng semprot nyamuk", emoji: "💨" },
  { text: "Obat kedaluwarsa", emoji: "💊" },
  { text: "HP rusak", emoji: "📱" },
  { text: "Sisa lem cair", emoji: "🧴" },
  { text: "Kaleng parfum", emoji: "🖨️" },
  { text: "Botol Tipe-X", emoji: "🧪" },
  { text: "Korek api gas", emoji: "🔥" },
  { text: "Sisa kapur barus", emoji: "🧊" },
];

export const ITEMS: TrashItem[] = [
  ...organikItemsData.map((d) => createItemBase(d.text, "organik", d.emoji)),
  ...anorganikItemsData.map((d) => createItemBase(d.text, "anorganik", d.emoji)),
  ...b3ItemsData.map((d) => createItemBase(d.text, "b3", d.emoji)),
];

export function getRandomItem(): TrashItem {
  return ITEMS[Math.floor(Math.random() * ITEMS.length)];
}

export function getItemsByCategory(category: ItemCategory): TrashItem[] {
  return ITEMS.filter((item) => item.category === category);
}
