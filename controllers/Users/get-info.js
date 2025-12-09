import Users from "../../models/Users/user.model.js";

const Get_User = async (req, res) => {
    const User_Id = req.user_id;

    const User_Found = await Users.findOne({ user_id: User_Id });
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    const { _id, ...Location } = User_Found.location.toObject();

    return res.status(200).json({
        user_id: User_Found.user_id,
        first_name: User_Found.first_name,
        last_name: User_Found.last_name,
        email: User_Found.email,
        bookings: User_Found.bookings,
        rating: User_Found.rating,
        rating_count: User_Found.rating_count,
        status: User_Found.status,
        location: Location,
        phone: User_Found.phone
    });
}

export default Get_User;