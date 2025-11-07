
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/product.js";  
import cartRoutes from "./routes/cart.js"; 

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());





app.get("/", (req, res) => {
  res.send("Mock E-Com Cart Backend is running 🚀");
});

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
