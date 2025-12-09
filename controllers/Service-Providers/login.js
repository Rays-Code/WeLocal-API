import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";
import { Service_Provider_Login_Schema } from "../../validators/Service-Providers/login-schema.js";

const Login_Service_Provider = async (req, res) => {
    const body = req.body;

    const { success } = Service_Provider_Login_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    };

    const Service_Provider_Found = await Service_Providers.findOne({ email: body.email});
    if(!Service_Provider_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    const Password_Match = await bcrypt.compare(body.password, Service_Provider_Found.password);
    if(!Password_Match){
        return res.status(400).json({
            msg: "Invalid password"
        })
    };

    const token = "Bearer " + jwt.sign({ Service_Provider_Id: Service_Provider_Found.service_provider_id}, process.env.JWT_KEY, { expiresIn: "7d"});

    return res.status(200).json({
        msg: "You are now logged in",
        token: token
    });
}

export default Login_Service_Provider;