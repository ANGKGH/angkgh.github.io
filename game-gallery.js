// Dateistatus: Wichtig | Autor: ANGK-SWARM | Programmierer: ANGK-SWARM | Inhaber: ANGK-SWARM
(() => {
 const links = [...document.querySelectorAll('.screenshot')];
 const dialog = document.querySelector('.lightbox');
 if (!dialog || typeof dialog.showModal !== 'function') return;
 const image = dialog.querySelector('img');
 const caption = dialog.querySelector('.image-caption');
 let index = 0, opener;
 function show(next) {
  index = (next + links.length) % links.length;
  image.src = links[index].getAttribute('href');
  image.alt = links[index].querySelector('img').alt;
  caption.textContent = `${index + 1} / ${links.length} · ${links[index].dataset.caption}`;
 }
 links.forEach((link, i) => link.addEventListener('click', event => {
  event.preventDefault(); opener = link; show(i); dialog.showModal();
 }));
 dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
 dialog.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
 dialog.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
 dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
 });
 dialog.addEventListener('close', () => opener?.focus());
})();
