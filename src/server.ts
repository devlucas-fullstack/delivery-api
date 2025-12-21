import express from "express";
import { errorHandler } from "./middlewares/error-handler";
import "express-async-errors";
import routes from "@/routes/index";
import "dotenv/config";

const app = express();

app.use(express.json());
app.use(routes);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server is running on port 3333"));
