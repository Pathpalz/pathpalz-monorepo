export const reportErrorToSlack = async (
  error: string,
  source?: string,
  lineno?: number,
  colno?: number,
  errorObj?: any
) => {
  const n8nWebhookUrl = 'https://pathpalz.app.n8n.cloud/webhook/frontend-alerts';

  const payload = {
    event: 'Client-side Error',
    status: 'error',
    summary: error,
    details: `Source: ${source}\nLine: ${lineno}, Column: ${colno}\nStack: ${errorObj?.stack || 'No stack trace'}`,
  };

  try {
    await fetch(n8nWebhookUrl, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('❌ Failed to send error to n8n:', err);
  }
};
