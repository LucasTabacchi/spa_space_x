
const API = "https://api.spacexdata.com/v5/launches";

export async function fetchLaunches() {
  const res = await fetch(API);
  if (!res.ok) throw new Error("No se pudo obtener lanzamientos");
  return await res.json();
}

export async function fetchLaunchById(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) throw new Error("No se encontró el lanzamiento");
  return await res.json();
}

export function formatDate(iso) {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat("es-AR", {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(d);
  } catch (_) { return iso; }
}
