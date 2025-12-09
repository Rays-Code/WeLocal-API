import bcrypt from "bcrypt";
import Users from "../../models/Users/user.model.js";
import User_Update_Schema from "../../validators/Users/update-schema.js";

const Update_User = async (req, res) => {
    const body = req.body;
    const User_Id = req.user_id;

    const { success } = User_Update_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    }

    const User_Found = await Users.findOne({ user_id: User_Id });
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign up!"
        });
    }

    const Update_Data = { ...body };

    if(body.old_password && body.new_password){
        const Old_Password_Match = await bcrypt.compare(body.old_password, User_Found.password);
        if(!Old_Password_Match){
            return res.status(400).json({
                msg: "You have entered wrong password."
            })
        }

        const salt = await bcrypt.genSalt(10);
        const Password_Hash = await bcrypt.hash(body.new_password, salt);

        const New_Password_Match = await bcrypt.compare(body.new_password, User_Found.password);

        if(Old_Password_Match && New_Password_Match){
            return res.status(200).json({
                msg: "Old and new password can't be same."
            })
        }

        Update_Data.password = Password_Hash;
    }

    const Update_User_Details = await Users.updateOne({ user_id: User_Id }, Update_Data);

    return res.status(200).json({
        msg: "Your details has been updated."
    })
}

export default Update_User;