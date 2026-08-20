import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 4000);
const app = createApp();

app.listen(PORT, () => {
  console.log(`[finsight-backend] API listening on http://localhost:${PORT}`);
});
