// Keep the current section when switching languages.
const languageLink = document.querySelector('.language');
const otherPage = languageLink.getAttribute('href');

function updateLanguageLink() {
  languageLink.href = otherPage + window.location.hash;
}

updateLanguageLink();
window.addEventListener('hashchange', updateLanguageLink);
