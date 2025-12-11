import express from "express";
import { errorHandler } from "./middlewares/error-handler";
import "express-async-errors";

const app = express();

app.use(express.json());
app.use(errorHandler);

app.listen(3333, () => console.log("Server is running on port 3333"));
