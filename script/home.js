// Keep the shortcut local to a focused document. Radio controls retain their native keys.
const paper = document.querySelector('.sample-paper');
if (paper) {
  paper.setAttribute('aria-keyshortcuts', 'Space');
  paper.setAttribute('aria-description', paper.dataset.keyHint);
  const desk = paper.closest('.sample-desk');
  const announcement = document.createElement('span');
  announcement.className = 'visually-hidden';
  announcement.setAttribute('role', 'status');
  desk.append(announcement);
  desk.addEventListener('change', event => {
    if (event.target.name === 'mode') announcement.textContent = event.target.labels[0].textContent.trim();
  });
  paper.addEventListener('keydown', event => {
    if (event.key !== ' ' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    if (event.repeat) return;
    const next = desk.querySelector('input[name="mode"]:not(:checked)');
    next.click();
  });
}
