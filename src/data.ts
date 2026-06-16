import { Member, SongYear } from '../types';

export const membersData: Member[] = [
  {
    id: "jisoo",
    name: "Jisoo",
    fullName: "Kim Ji-soo",
    birthDate: "1995-01-03",
    birthPlace: "Gunpo, Gyeonggi, Janubiy Koreya",
    age: new Date().getFullYear() - 1995,
    role: "Vokalist, Vizual",
    color: "#ffb6c1",
    likes: ["Pikachu", "Kitob o'qish", "O'yin o'ynash", "Binafsharang", "Itlar (Dalgom)"],
    soloSongs: ["Flower", "All Eyes On Me"],
    image: "https://images.unsplash.com/photo-1621609764095-b32bbe35cf3a?q=80&w=800&auto=format&fit=crop" // Placeholder aesthetics
  },
  {
    id: "jennie",
    name: "Jennie",
    fullName: "Kim Jennie",
    birthDate: "1996-01-16",
    birthPlace: "Seul, Janubiy Koreya",
    age: new Date().getFullYear() - 1996,
    role: "Asosiy Repper, Vokalist",
    color: "#ffc0cb",
    likes: ["Moda", "Suratkashlik", "Chanel", "Qora va Pushti ranglar", "Itlar (Kuma, Kai)"],
    soloSongs: ["Solo", "You & Me", "Mantra"],
    image: "https://images.unsplash.com/photo-1611042553365-9b101441c135?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "rose",
    name: "Rosé",
    fullName: "Roseanne Park / Park Chae-young",
    birthDate: "1997-02-11",
    birthPlace: "Oklend, Yangi Zelandiya",
    age: new Date().getFullYear() - 1997,
    role: "Asosiy Vokalist, Yetakchi Raqqosa",
    color: "#ffe4e1",
    likes: ["Gitara chalish", "Rasm chizish", "Gullar", "Och pushti rang", "Itlar (Hank)"],
    soloSongs: ["On The Ground", "Gone", "APT.", "Number One Girl"],
    image: "https://images.unsplash.com/photo-1548484841-f6f76527b165?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "lisa",
    name: "Lisa",
    fullName: "Lalisa Manobal",
    birthDate: "1997-03-27",
    birthPlace: "Buriram, Tailand",
    age: new Date().getFullYear() - 1997,
    role: "Asosiy Raqqosa, Yetakchi Repper, Sub-Vokalist, Maknae",
    color: "#ffff00",
    likes: ["Raqs tushish", "Mushuklar (Leo, Luca, Lily, Louis, Lego)", "Suratkashlik", "Sariq rang"],
    soloSongs: ["Lalisa", "Money", "Rockstar", "New Woman", "Moonlit Floor"],
    image: "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?q=80&w=800&auto=format&fit=crop"
  }
];

export const discography: SongYear[] = [
  { year: 2016, songs: ["Boombayah", "Whistle", "Playing with Fire", "Stay"] },
  { year: 2017, songs: ["As If It's Your Last"] },
  { year: 2018, songs: ["Ddu-Du Ddu-Du", "Forever Young", "Really", "See U Later", "Kiss and Make Up"] },
  { year: 2019, songs: ["Kill This Love", "Don't Know What To Do", "Kick It", "Hope Not"] },
  { year: 2020, songs: ["How You Like That", "Ice Cream", "Lovesick Girls", "Pretty Savage", "Bet You Wanna", "Crazy Over You", "Love To Hate Me", "You Never Know"] },
  { year: 2022, songs: ["Pink Venom", "Shut Down", "Typa Girl", "Yeah Yeah Yeah", "Hard to Love", "The Happiest Girl", "Tally", "Ready For Love"] },
  { year: 2023, songs: ["The Girls"] }
];

export const futureInfo = `
BLACKPINK guruhining kelajagi va Blinklar bilan qolishi haqida:
2023-yilning dekabr oyida BLACKPINK guruh a'zolari YG Entertainment bilan guruh faoliyati uchun shartnomalarini uzaytirdilar. Bu degani BLACKPINK guruhi tarqalib ketmaydi va kelajakda ham birgalikda musiqa yaratishda va konsertlar berishda davom etadi. 
Biroq, qizlarning har biri o'zining yakkaxon faoliyati (solo karerasi) uchun alohida agentliklarga o'tishdi (masalan, Jennie ODD ATELIER, Lisa LLOUD, Jisoo BLISSOO kompaniyalarini tuzdi, Rosé esa The Black Label bilan shartnoma imzoladi). 
Demak, Blinklar uchun xushxabar: Ular hech qachon guruh sifatida tarqalib, ketish niyatida emaslar va guruh sifatidagi shartnoma yana bir necha yillarga mo'ljallangan. Ular hozirda o'zlarining shaxsiy loyihalari ustida ishlashmoqda va kelajakda guruh bo'lib katta kembek (qaytish) qilishlari kutilmoqda!
`;
