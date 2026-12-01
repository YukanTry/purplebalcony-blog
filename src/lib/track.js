// Pushes an event to GTM's dataLayer (loaded by TrackingHead). Never send personal data here: no NIF, IBAN,
// documents or anything typed by the reader. Without GTM (blocked, not loaded yet) it does nothing.
export const track = (event, props = {}) => {
  try {
    window.dataLayer?.push({ event, ...props });
  } catch {
    // ponytail: tracking must never break the page.
  }
};

// Shared properties of every guide event.
export const guideContext = ({ n, path, cluster = 'contrato', locale = 'es' }) => ({
  source_page: path,
  guide_number: n,
  content_cluster: cluster,
  content_locale: locale,
});
