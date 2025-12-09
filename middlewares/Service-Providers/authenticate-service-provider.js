import jwt from "jsonwebtoken";
import Blacklisted_Token from "../../models/common/blacklisted-token.js";

const Authenticate_Service_Provider = async (req, res, next) => {
    const authorization = req.headers["authorization"];

    if(!authorization || !authorization.startsWith("Bearer ")){
        return res.status(403).json({
            error: "Unauthorized, invalid token"
        })
    }

    const token = authorization.split(' ')[1];

    const Blacklisted_Token_Found = await Blacklisted_Token.findOne({ token: token, type: "service provider" });
    if(Blacklisted_Token_Found){
        return res.status(400).json({
            msg: "Token expired or invalid"
        })
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        req.service_provider_id = decoded.Service_Provider_Id;
        req.token = token;
        next();
    } catch (err) {
        return res.status(403).json({
            msg: "Verification failed"
        })
    }
}

export default Authenticate_Service_Provider;