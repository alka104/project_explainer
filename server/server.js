import dotenv from "dotenv";
dotenv.config({ path: "./.env" });  // 🔥 force load

import app from "./app.js";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});