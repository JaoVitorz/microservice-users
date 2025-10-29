import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./user-service/src/database/connection.js";
import userRoutes from "./user-service/src/routes/userRoutes.js";
import { swaggerDocs } from "./user-service/src/docs/swagger.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// rotas principais
app.use("/api/users", userRoutes);

// swagger
swaggerDocs(app);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`🚀 Microservice Users rodando na porta ${PORT}`)
);
