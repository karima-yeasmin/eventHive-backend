import app from './app.js';
import { initDB } from './config/db.js';
import { env } from './config/env.js';

 const PORT = 8000;

const startServer = async () => {
  await initDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};

 startServer().catch((err)=>{
  console.error(err);
  process.exit(1)
 });