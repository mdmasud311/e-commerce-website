import app from "./app.js";
import { connectCloudinary } from "./db/cloudinay.js";

const port = 4000;

connectCloudinary();

app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
