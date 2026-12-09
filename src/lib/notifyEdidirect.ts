
const SITE_FORM_ENDPOINT = 'https://www.goodheartapp.com/api/site-form';

/** Email edidirect about a form submission. Best effort: never blocks or fails the visitor's flow. */
export async function notifyEdidirect(form: string, fields: Record<string, string | number | boolean | null | undefined>): Promise<void> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value == null || value === '') continue;
    clean[key] = value;
  }
  try {
    await fetch(SITE_FORM_ENDPOINT, {
      method: 'POST',
      // text/plain keeps this a simple CORS request (no preflight); the endpoint parses the JSON body.
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ site: 'investors-goodheart', form, company_url: '', fields: clean }),
      keepalive: true,
    });
  } catch {
    // The submission is already stored or acknowledged; a notification failure must not surface to the visitor.
  }
}
