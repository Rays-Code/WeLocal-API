import bcrypt from "bcrypt";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";
import GenerateUniqueId from "../../services/generate-unique-id.js";
import { Service_Provider_Register_Schema } from "../../validators/Service-Providers/register-schema.js";
import account_statuses from "../../data/account-statuses.data.js";
import jwt  from "jsonwebtoken";

const Register_Service_Provider = async (req, res) => {
    const body = req.body;

    const { success } = Service_Provider_Register_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs."
        })
    }

    const Service_Provider_Found = await Service_Providers.findOne({ email: body.email });
    if(Service_Provider_Found){
        return res.status(400).json({
            msg: "Your account already exists, Login!"
        });
    }

    const Service_Provider_Id = await GenerateUniqueId("service provider");

    const salt = await bcrypt.genSalt(10);
    const Password_Hash = await bcrypt.hash(body.password, salt);

    const New_Service_Provider = await Service_Providers.create({
        service_provider_id: Service_Provider_Id,
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        password: Password_Hash,
        location: {
            pincode: body.pincode
        },
        service_provided: body.service_provided,
        status: account_statuses[1]
    });

    const token = "Bearer " + jwt.sign({ Service_Provider_Id:  New_Service_Provider.service_provider_id }, process.env.JWT_KEY);

    return res.status(201).json({
        msg: "Your account has been created.",
        token: token
    });
}

export default Register_Service_Provider;