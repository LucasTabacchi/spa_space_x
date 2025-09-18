
export function mount(htmlString, node) { node.innerHTML = htmlString; }
export function el(selector) {
  const n = document.querySelector(selector);
  if (!n) throw new Error(`No se encontró el elemento: ${selector}`);
  return n;
}
export function goTo(hashPath) { window.location.hash = hashPath; }
