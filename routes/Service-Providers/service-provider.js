import express from "express";
import Register_Service_Provider from "../../controllers/Service-Providers/register.js";
import Authenticate_Service_Provider from "../../middlewares/Service-Providers/authenticate-service-provider.js";
import Get_Service_Provider from "../../controllers/Service-Providers/get-info.js";
import Login_Service_Provider from "../../controllers/Service-Providers/login.js";
import Logout_Service_Provider from "../../controllers/Service-Providers/logout.js";
import Update_Service_Provider from "../../controllers/Service-Providers/update.js";
import Get_Appointments_Service_Provider from "../../controllers/Service-Providers/get-appointments.js";
import Get_Appointment_By_Id_Service_Provider from "../../controllers/Service-Providers/get-appointments-by-id.js";

const Service_Provider_Router = express.Router();

Service_Provider_Router.post('/register', Register_Service_Provider);
Service_Provider_Router.get('/info', Authenticate_Service_Provider, Get_Service_Provider);
Service_Provider_Router.post('/login', Login_Service_Provider);
Service_Provider_Router.post('/logout', Authenticate_Service_Provider, Logout_Service_Provider);
Service_Provider_Router.put('/update', Authenticate_Service_Provider, Update_Service_Provider);
Service_Provider_Router.get('/appointments', Authenticate_Service_Provider, Get_Appointments_Service_Provider);
Service_Provider_Router.get('/appointments/:appointment_id', Authenticate_Service_Provider, Get_Appointment_By_Id_Service_Provider);

export default Service_Provider_Router;