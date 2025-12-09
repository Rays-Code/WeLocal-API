import Orders from "../../models/Orders/order.model.js";
import Users from "../../models/Users/user.model.js";

const Get_Booking_By_Id_User = async (req, res) => {
    const User_Id = req.user_id;
    const Booking_Id = req.params.booking_id;

    const User_Found = await Users.findOne({ user_id: User_Id });
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    if(!Booking_Id){
        return res.status(400).json({
            msg: "Booking Id is required."
        })
    };

    if(User_Found.bookings.length === 0){
        return res.status(400).json({
            msg: "You have no bookings right now."
        })
    };

    const Booking_Found = await Orders.findOne({ order_id: Booking_Id });
    if(!Booking_Found){
        return res.status(400).json({
            msg: `You have no booking at Booking Id: ${Booking_Id}`
        })
    };

    return res.status(200).json({
        msg: `You have the following booking for Booking Id: ${Booking_Id}`,
        booking: Booking_Found
    });
}

export default Get_Booking_By_Id_User;