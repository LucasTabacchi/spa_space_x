
export function Layout(content = "") {
  return `
    <div class="container">
      <nav class="nav">
        <span class="brand">🚀 SpaceX Launches</span>
        <a href="#/">Inicio</a>
        <a href="#/about">Acerca</a>
      </nav>
      <main>${content}</main>
    </div>
  `;
}
