
import { fetchLaunches } from "../services/spacex.js";

const placeholder = "https://dummyimage.com/400x400/0a0f1f/ffffff&text=No+Image";

export function HomePage() {
  let content = `
    <h1>Despegues SpaceX</h1>
    <p class="meta">Fuente: <code>https://api.spacexdata.com/v5/launches</code></p>
    <div class="grid" id="grid"></div>
  `;

  setTimeout(async () => {
    const grid = document.getElementById("grid");
    grid.innerHTML = "<p>Cargando lanzamientos...</p>";
    try {
      const launches = await fetchLaunches();
      grid.innerHTML = launches.map(l => {
        const img = l?.links?.patch?.small || placeholder;
        const name = l?.name ?? "—";
        const id = l?.id;
        return `
          <a class="card" href="#/launch/${id}" aria-label="Detalle de ${name}">
            <img src="${img}" alt="Patch de ${name}" loading="lazy" />
            <div class="body">
              <h3 class="title">${name}</h3>
              <div class="meta">Vuelo #${l?.flight_number ?? "—"}</div>
            </div>
          </a>
        `;
      }).join("");
    } catch (err) {
      grid.innerHTML = `<p>Ocurrió un error al cargar: ${err.message}</p>`;
    }
  }, 0);

  return content;
}
