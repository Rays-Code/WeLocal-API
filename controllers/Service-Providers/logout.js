import jwt  from "jsonwebtoken";
import Blacklisted_Token from "../../models/common/blacklisted-token.js";

const Logout_Service_Provider = async (req, res) => {
    const token = req.token;

    const decoded = jwt.decode(token, process.env.JWT_KEY);
    if(!decoded || !decoded.exp){
        return res.status(400).json({
            msg: "Invalid token format"
        })
    }

    const New_Blacklisted_Token = await Blacklisted_Token.create({
        token: token,
        expiresAt: new Date(decoded.exp * 1000),
        type: "service provider"
    });

    res.status(200).json({
        msg: "You have now logged out"
    });
}

export default Logout_Service_Provider;