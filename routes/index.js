import express from "express";
import User_Router from "./Users/user.js";
import Service_Provider_Router from "./Service-Providers/service-provider.js";
import Order_Router from "./Orders/order.js";

const Root_Router = express.Router();

Root_Router.use('/user', User_Router);
Root_Router.use('/service-provider', Service_Provider_Router);
Root_Router.use('/order', Order_Router);

export default Root_Router;