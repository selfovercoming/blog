// Runs inline in <head> too, so the right language shows from the first paint.
// Pages contain both languages; `globals.css` hides the one not chosen.
export const langEffect = function () {
  document.documentElement.lang =
    localStorage.getItem('lang') === 'en' ? 'en' : 'ko';
};
