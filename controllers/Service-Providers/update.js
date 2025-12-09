import bcrypt from "bcrypt";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";
import Service_Provider_Update_Schema from "../../validators/Service-Providers/update-schema.js";

const Update_Service_Provider = async (req, res) => {
    const body = req.body;
    const Service_Provider_Id = req.service_provider_id;

    const { success } = Service_Provider_Update_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    };

    const Service_Provider_Found = await Service_Providers.findOne({ service_provider_id: Service_Provider_Id });
    if(!Service_Provider_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign up!"
        })
    };

    const Update_Data = { ...body };

    if(body.old_password && body.new_password){
        const Old_Password_Match = await bcrypt.compare(body.old_password, Service_Provider_Found.password);
        if(!Old_Password_Match){
            return res.json(400).json({
                msg: "You have entered wrong password."
            })
        }

        const salt = await bcrypt.genSalt(10);
        const Password_Hash = bcrypt.hash(body.new_password, salt);

        const New_Password_Match = await bcrypt.compare(body.new_password, Service_Provider_Found.password);
        if(Old_Password_Match && New_Password_Match){
            return res.status(400).json({
                msg: "Old and new password can't be same."
            })
        }

        Update_Data.password = Password_Hash;
    }

    const Update_Service_Provider_Details = await Service_Providers.updateOne({ service_provider_id: Service_Provider_Id }, Update_Data);

    return res.status(200).json({
        msg: "Your details has been updated."
    })
}

export default Update_Service_Provider;