import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { sendVisitFormEmail } from './lib/brevo.js';

function apiSubmitPlugin(env) {
  return {
    name: 'api-submit-dev',
    configureServer(server) {
      server.middlewares.use('/api/submit', (req, res, next) => {
        if (req.method !== 'POST') {
          return next();
        }

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const data = JSON.parse(body || '{}');
            await sendVisitFormEmail(data, {
              BREVO_API_KEY: env.BREVO_API_KEY,
              BREVO_SENDER_EMAIL: env.BREVO_SENDER_EMAIL,
              BREVO_SENDER_NAME: env.BREVO_SENDER_NAME,
              RECIPIENT_EMAIL: env.RECIPIENT_EMAIL,
            });
            res.statusCode = 200;
            res.end(JSON.stringify({ success: true }));
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                success: false,
                message: err.message || 'Failed to send email.',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), apiSubmitPlugin(env)],
  };
});
