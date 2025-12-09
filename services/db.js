import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connect_DB = () => {
    mongoose.connect(process.env.DB_URI)
    .then(() => console.log("DB connected successfully"))
    .catch((err) => console.log(`DB Error: ${err}`))
}

export default connect_DB;

