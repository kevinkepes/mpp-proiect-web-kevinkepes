export interface Spectacol {
  id?: number | null;
  numeArtist: string;
  locatie: string;
  dataSpectacol: string;
  locuriDisponibile: number;
  locuriVandute: number;
}

export type SpectacolInput = Omit<Spectacol, "id">;

