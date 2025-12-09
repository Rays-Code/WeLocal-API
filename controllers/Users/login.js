import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Users from "../../models/Users/user.model.js";
import { User_Login_Schema } from "../../validators/Users/login-schema.js";

const Login_User = async (req, res) => {
    const body = req.body;

    const { success } = User_Login_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    }

    const User_Found = await Users.findOne({ email: body.email});
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    }

    const Password_Match = bcrypt.compare(body.password, User_Found.password);
    if(!Password_Match){
        return res.status(400).json({
            msg: "Invalid password"
        })
    }

    const token = "Bearer " + jwt.sign({ userId: User_Found.user_id }, process.env.JWT_KEY, { expiresIn: "7d" });

    res.status(200).json({
        msg: "You are now logged in",
        token: token
    })
}

export default Login_User;