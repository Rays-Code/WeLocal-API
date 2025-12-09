import express from "express";
import Register_User from "../../controllers/Users/register.js";
import Login_User from "../../controllers/Users/login.js";
import Logout_User from "../../controllers/Users/logout.js";
import Authenticate_User from "../../middlewares/Users/authenticate-user.js";
import Update_User from "../../controllers/Users/update.js";
import Get_User from "../../controllers/Users/get-info.js";
import Create_Booking_User from "../../controllers/Users/create-booking.js";
import Get_Bookings_User from "../../controllers/Users/get-bookings.js";
import Get_Booking_By_Id_User from "../../controllers/Users/get-booking-by-id.js";

const User_Router = express.Router();

User_Router.post('/register', Register_User);
User_Router.get('/info', Authenticate_User, Get_User);
User_Router.post('/login', Login_User);
User_Router.post('/logout', Authenticate_User, Logout_User);
User_Router.put('/update', Authenticate_User, Update_User);
User_Router.post('/create-booking', Authenticate_User, Create_Booking_User);
User_Router.get('/bookings', Authenticate_User, Get_Bookings_User);
User_Router.get('/bookings/:booking_id', Authenticate_User, Get_Booking_By_Id_User);

export default User_Router;