export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** POSTs a form as JSON. Resolves 'preview' when no endpoint is configured, so nothing is sent. */
export async function submitForm(endpoint: string | undefined, body: object): Promise<'sent' | 'preview' | 'failed'> {
  if (!endpoint) return 'preview';
  try {
    const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
    return res.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
