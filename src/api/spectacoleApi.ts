import type { Spectacol, SpectacolInput } from "../types/Spectacol";

const BASE_URL = "/api/spectacole";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers
    },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Cererea a esuat cu status ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function getSpectacole(numeArtist?: string): Promise<Spectacol[]> {
  const query = numeArtist?.trim()
    ? `?numeArtist=${encodeURIComponent(numeArtist.trim())}`
    : "";

  return request<Spectacol[]>(`${BASE_URL}${query}`);
}

export function createSpectacol(spectacol: SpectacolInput): Promise<Spectacol> {
  return request<Spectacol>(BASE_URL, {
    method: "POST",
    body: JSON.stringify(spectacol)
  });
}

export function updateSpectacol(id: number, spectacol: SpectacolInput): Promise<Spectacol> {
  return request<Spectacol>(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(spectacol)
  });
}

export function deleteSpectacol(id: number): Promise<void> {
  return request<void>(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
}

