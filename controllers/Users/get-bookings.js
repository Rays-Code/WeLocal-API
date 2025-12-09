import Orders from "../../models/Orders/order.model.js";
import Users from "../../models/Users/user.model.js";

const Get_Bookings_User = async (req, res) => {
    const User_Id = req.user_id;

    const User_Found = await Users.findOne({ user_id: User_Id });
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    if(User_Found.bookings.length === 0){
        return res.status(400).json({
            msg: "You have no bookings right now."
        })
    }

    let All_Bookings = [];

    for(let i=0; i<User_Found.bookings.length; i++){
        const Booking = await Orders.findOne({ order_id: User_Found.bookings[i]});
        All_Bookings.push(Booking);
    };

    return res.status(200).json({
        msg: "You have the following bookings.",
        bookings: All_Bookings
    })
}

export default Get_Bookings_User;