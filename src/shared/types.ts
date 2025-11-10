export interface IInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface ILocationRef {
  name: string;
  url: string;
}

export interface ICharacter {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: "Female" | "Male" | "Genderless" | "unknown";
  origin: ILocationRef;
  location: ILocationRef;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface ICharactersResponse {
  info: IInfo;
  results: ICharacter[];
}
