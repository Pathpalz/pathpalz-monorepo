export const sendSlackAlert = async () => {
  try {
    await fetch("https://pathpalz.app.n8n.cloud/webhook-test/frontend-alerts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: "🔥 An error or alert occurred on the frontend!",
        severity: "high",
        timestamp: new Date().toISOString(),
      }),
    });
    console.log("Slack alert sent via n8n ✅");
  } catch (error) {
    console.error("Failed to send alert to n8n 👎", error);
  }
};
