
import { fetchLaunchById, formatDate } from "../services/spacex.js";

const placeholder = "https://dummyimage.com/400x400/0a0f1f/ffffff&text=No+Image";

export function LaunchPage({ path } = {}) {
  const id = path.split("/")[2];
  let content = `
    <a href="#/" class="badge">← Volver</a>
    <div id="detail" class="section">Cargando detalle...</div>
  `;

  setTimeout(async () => {
    const node = document.getElementById("detail");
    try {
      const l = await fetchLaunchById(id);
      const img = l?.links?.patch?.large || l?.links?.patch?.small || placeholder;
      const failures = Array.isArray(l?.failures) ? l.failures : [];
      const failureHtml = failures.length
        ? `<ul>` + failures.map(f => `<li>${f?.reason ?? "—"}${f?.time ? ` (t=${f.time}s)` : ""}${f?.altitude ? `, alt=${f.altitude}m` : ""}</li>`).join("") + `</ul>`
        : `<span class="meta">Sin fallas registradas</span>`;

      node.innerHTML = `
        <div class="flex">
          <img src="${img}" alt="Patch de ${l?.name ?? "—"}" class="detail-img" />
          <div>
            <h1 style="margin:0">${l?.name ?? "—"}</h1>
            <div class="meta">Vuelo #${l?.flight_number ?? "—"}</div>
            <div class="meta">Fecha/Hora: ${formatDate(l?.date_utc)}</div>
            <div class="section">
              <h3 style="margin:.2rem 0;">Detalle</h3>
              <p>${l?.details ?? "<span class='meta'>Sin detalle</span>"}</p>
            </div>
            <div class="section">
              <h3 style="margin:.2rem 0;">Fallas</h3>
              ${failureHtml}
            </div>
          </div>
        </div>
      `;
    } catch (err) {
      node.innerHTML = `<p>Ocurrió un error al cargar: ${err.message}</p>`;
    }
  }, 0);

  return content;
}
