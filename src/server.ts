import cors from "cors";
import express from "express";
import helmet from "helmet";
import routes from "./routes";

const app: express.Express = express();

app.use(cors());
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

export default app;
