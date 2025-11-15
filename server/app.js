import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { mongoDBconnect } from "./db/databse.js";
import { userRouter } from "./routers/userRoute.js";
import { productRouter } from "./routers/productRouter.js";
import { cartRouter } from "./routers/cartRoute.js";
import { orderRouter } from "./routers/ordersRouter.js";

const app = express();
config({ path: "./config/config.env" });

app.use(express.json());
app.use(cors());
mongoDBconnect();

app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)

app.get("/", (req, res) => {
  res.send("Api is Working");
});

export default app;
