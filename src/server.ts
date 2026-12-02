import app from './app.js';
// import { initDB } from './config/db.js';
// import { env } from './config/env.js';

// const startServer = async () => {
//   await initDB();

//   app.listen(env.PORT, "0.0.0.0", () => {
//     console.log(`Server is running on port ${env.PORT}`);
//   });
// };

// startServer().catch((err) => {
//   console.error(err);
//   process.exit(1);
// }); 

export default app;