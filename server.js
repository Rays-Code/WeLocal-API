import express from "express";
import dotenv from "dotenv";
import Root_Router from "./routes/index.js";
import connect_DB from "./services/db.js";

const app = express();

// configs
app.use(express.json());
dotenv.config();

// DB connection
connect_DB();

app.use('/api/v1', Root_Router)


app.listen(process.env.PORT, () => console.log(`${process.env.NAME} server is running on PORT ${process.env.PORT}`));