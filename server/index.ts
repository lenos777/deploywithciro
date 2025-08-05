import { createServer } from './createServer';

const PORT = process.env.PORT || 4000;

const app = createServer();

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`);
});
