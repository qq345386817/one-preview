const languageSwitch = document.querySelector('.language-switch');
if (languageSwitch) {
  const languages = languageSwitch.querySelector('select');
  const submitButton = languageSwitch.querySelector('button[type="submit"], button');
  const initialValue = languages ? languages.value : '';
  if (languages && submitButton) {
    const syncDirty = () => {
      submitButton.dataset.dirty = String(languages.value !== initialValue);
    };
    languages.addEventListener('change', syncDirty);
    syncDirty();
  }
  languageSwitch.addEventListener('submit', event => {
    event.preventDefault();
    if (languages && languages.value) {
      window.location.assign(languages.value + window.location.hash);
    }
  });
  languageSwitch.hidden = false;
}
