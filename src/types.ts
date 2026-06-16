export interface Member {
  id: string;
  name: string;
  fullName: string;
  birthDate: string;
  birthPlace: string;
  age: number;
  role: string;
  color: string;
  likes: string[];
  soloSongs: string[];
  image: string;
}

export interface SongYear {
  year: number;
  songs: string[];
}
