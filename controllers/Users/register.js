import jwt from "jsonwebtoken";
import Users from "../../models/Users/user.model.js";
import bcrypt from "bcrypt";
import GenerateUniqueId from "../../services/generate-unique-id.js";
import { User_Register_Schema } from "../../validators/Users/register-schema.js";

const Register_User = async (req, res) => {
    const body = req.body;

    const { success } = User_Register_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    };

    const User_Found = await Users.findOne({ email: body.email});
    if(User_Found){
        return res.status(400).json({
            msg: "Your account already exists, Login!"
        })
    };

    const User_Id = await GenerateUniqueId("user");

    const salt = await bcrypt.genSalt(10);
    const Password_Hash = await bcrypt.hash(body.password, salt);

    const New_User = await Users.create({...body, user_id: User_Id, password: Password_Hash});

    const token = "Bearer " + jwt.sign({ userId: New_User.user_id}, process.env.JWT_KEY, { expiresIn: "7d" });

    return res.status(201).json({
        msg: "Your account has been created.",
        token: token
    })
}

export default Register_User;