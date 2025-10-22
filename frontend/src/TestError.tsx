import React, { useEffect } from 'react';

export default function TestError() {
  useEffect(() => {
    throw new Error("🚨 Test error to check Slack alert via n8n webhook");
  }, []);

  return <div>Testing error reporting to Slack...</div>;
}
