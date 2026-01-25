import type { ThemaResource, GebietResource } from "../Resources";
import { fetchWithErrorHandling } from "./fetchWithErrorHandling";
import { themen, gebiete } from "./testdata";

export async function getAlleGebiete(): Promise<GebietResource[]> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    return Promise.resolve(gebiete);
  } else {
    const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/alle`);
    if (!response.ok) throw new Error("Fehler beim Laden der Gebiete");
    return await response.json();
  }
}

export async function getAlleThemen(gebietId: string): Promise<ThemaResource[]> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    const gefilterte = themen.filter(t => t.gebiet === gebietId);
    return Promise.resolve(gefilterte);
  } else {
    const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/${gebietId}/themen`);
    if (!response.ok) {
      throw new Error("Fehler beim Laden der Themen");
    }
    return await response.json();
  }
}

export async function getGebiet(gebietId: string): Promise<GebietResource> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    const gebiet = gebiete.find(g => g.id === gebietId);
    if (!gebiet){
      throw new Error ("Gebiet nicht gefunden")
    }
    return Promise.resolve(gebiet);
  } else {
    const response = await fetchWithErrorHandling(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/${gebietId}`);
    return await response.json();
  }
}

export async function getThema(themaId: string): Promise<ThemaResource> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    const thema = themen.find(t => t.id === themaId);
    if (!thema){
      throw new Error ("Thema nicht gefunden")
    }
    return Promise.resolve(thema);
  } else {
    const response = await fetchWithErrorHandling(`${import.meta.env.VITE_API_SERVER_URL}/api/thema/${themaId}`);
    return await response.json();
  }
}
