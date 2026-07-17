import app from './app.js';
import 'dotenv/config';
import env from './utils/validEnv.js';

const port = env.PORT || 5000;

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});