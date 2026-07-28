export interface MusicTrack {
  id: string;
  nameId: string;
  nameEn: string;
  url: string;
  emoji: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "river-flow",
    nameId: "Gemercik Air Sungai",
    nameEn: "River Water Flow",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ad/River_Ambiance.ogg",
    emoji: "🌊",
  },
  {
    id: "lagu-memilah-sampah",
    nameId: "Jingle Memilah Sampah",
    nameEn: "Waste Sorting Song",
    url: "https://drive.google.com/uc?export=download&id=14Ie25JxPyuaKDt0GOjzCKDgQWbLlrcQF&confirm=t",
    emoji: "🎵",
  },
  {
    id: "forest-nature",
    nameId: "Suara Alam Hutan",
    nameEn: "Forest Nature Sounds",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/21/Forest_ambience_recorded_in_the_Palatinate_Forest.ogg",
    emoji: "🌲",
  },
  {
    id: "calm-nature",
    nameId: "Eco Zen Meditation",
    nameEn: "Eco Zen Meditation",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/A_Very_Calm_Place.ogg",
    emoji: "🍃",
  },
  {
    id: "lofi-cozy",
    nameId: "Belajar Bareng Sowie",
    nameEn: "Study with Sowie",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/15/Brahms-waltz01.ogg",
    emoji: "🎧",
  },
  {
    id: "chill",
    nameId: "Vibes Pagi Ceria",
    nameEn: "Cheerful Morning Vibes",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/91/Tchaikovsky_-_Dance_of_the_Sugar_Plum_Fairy.ogg",
    emoji: "🌅",
  },
  {
    id: "piano",
    nameId: "Piano Penyejuk Hati",
    nameEn: "Heart Warming Piano",
    url: "https://upload.wikimedia.org/wikipedia/commons/4/47/Beethoven_Moonlight_Sonata_1st_movement.ogg",
    emoji: "🎹",
  },
];
