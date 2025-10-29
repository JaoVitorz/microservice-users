import fs from "fs";
import { swaggerSpec } from "./user-service/src/docs/swagger.js";

fs.writeFileSync("./swagger.json", JSON.stringify(swaggerSpec, null, 2));
console.log("✅ swagger.json gerado com sucesso!");
