import express from "express";
import cors from "cors";
import userRoutes from "./src/routes/userRoutes.js";
import swaggerUi from "swagger-ui-express";
import swaggerDocs from ".swagger.json";
import swaggerUi from 'swagger-ui-express';
import swaggerFile from './swagger-output.json' assert { type: 'json' };

const app = express();

app.use(cors());
app.use(express.json());

// Rotas principais
import userRoutes from "./src/routes/userRoutes.js";
app.use("/api/users", userRoutes);

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));


export default app;
