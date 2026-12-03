const languageSwitch = document.querySelector('.language-switch');
if (languageSwitch) {
  const languages = languageSwitch.querySelector('select');
  languageSwitch.addEventListener('submit', event => {
    event.preventDefault();
    if (languages.value) window.location.assign(languages.value);
  });
  languageSwitch.hidden = false;
}
