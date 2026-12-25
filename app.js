/* Mods page: category filter. */
const filters = document.querySelector('.filters');
if (filters) {
  const mods = [...document.querySelectorAll('.mod')];
  const show = category => {
    for (const button of filters.children) button.setAttribute('aria-pressed', button.dataset.cat === category);
    for (const mod of mods) mod.hidden = !mod.dataset.cat.split(' ').includes(category);
  };
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) show(button.dataset.cat);
  });
}

/* Home page: name the mod under the pointer (or keyboard focus). */
const label = document.querySelector('.chest p');
if (label) {
  const title = label.textContent;
  const cells = document.querySelector('.cells');
  const name = event => { label.textContent = event.target.closest('a')?.getAttribute('aria-label') ?? title; };
  const reset = () => { label.textContent = title; };
  cells.addEventListener('pointerover', name);
  cells.addEventListener('focusin', name);
  cells.addEventListener('pointerleave', reset);
  cells.addEventListener('focusout', reset);
}
