import type { ThemaResource, GebietResource } from "../Resources";
import { fetchWithErrorHandling } from "./fetchWithErrorHandling";
import { themen, gebiete } from "./testdata";

export async function getAlleGebiete(profId?: string): Promise<GebietResource[]> {
  if (import.meta.env.VITE_REAL_FETCH !== "true") {
    await new Promise(r => setTimeout(r, 700));
    let visibleGebiete = gebiete.filter(g => g.public);
    if (profId) {
      const privateGebiete = gebiete.filter(g => g.verwalter === profId && !g.public);
      visibleGebiete = [...visibleGebiete, ...privateGebiete];
    }
    return visibleGebiete;
  } else {
    const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/alle`, {
      credentials: "include",
    });
    if (!response.ok) throw new Error("Fehler beim Laden der Gebiete");
    return await response.json();
  }
}


export async function getAlleThemen(gebietId: string, profId?: string): Promise<ThemaResource[]> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    let gebietThemen = themen.filter(t => t.gebiet === gebietId);
    const gebiet = gebiete.find(g => g.id === gebietId);
    if (gebiet && !gebiet.public && gebiet.verwalter !== profId) {
      return [];
    }
    return gebietThemen;
  } else {
    const response = await fetch(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/${gebietId}/themen`, {
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error("Fehler beim Laden der Themen");
    }
    return await response.json();
  }
}

export async function getGebiet(gebietId: string, profId?: string): Promise<GebietResource> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    const gebiet = gebiete.find(g => g.id === gebietId);
    if (!gebiet) throw new Error("Gebiet nicht gefunden");

    if (!gebiet.public && gebiet.verwalter !== profId) {
      throw new Error("Forbidden: Kein Zugriff auf dieses Gebiet");
    }

    return gebiet;
  } else {
    const response = await fetchWithErrorHandling(`${import.meta.env.VITE_API_SERVER_URL}/api/gebiet/${gebietId}`, {
      credentials: "include",
    });
    return await response.json();
  }
}

export async function getThema(themaId: string, profId?: string): Promise<ThemaResource> {
  if (import.meta.env.VITE_REAL_FETCH !== 'true') {
    await new Promise(r => setTimeout(r, 700));
    const thema = themen.find(t => t.id === themaId);
    if (!thema) throw new Error("Thema nicht gefunden");

    const gebiet = gebiete.find(g => g.id === thema.gebiet);
    if (gebiet && !gebiet.public && gebiet.verwalter !== profId) {
      throw new Error("Forbidden: Kein Zugriff auf das Thema des privaten Gebiets");
    }

    return thema;
  } else {
    const response = await fetchWithErrorHandling(`${import.meta.env.VITE_API_SERVER_URL}/api/thema/${themaId}`, {
      credentials: "include",
    });
    return await response.json();
  }
}
