import Appointment_Statuses from "../../data/appointment-status.data.js";
import Order_Statuses from "../../data/order-statuses.data.js";
import Orders from "../../models/Orders/order.model.js";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";
import Users from "../../models/Users/user.model.js";
import GenerateUniqueId from "../../services/generate-unique-id.js";
import User_Create_Booking_Schema from "../../validators/Users/create-booking-schema.js";

const Create_Booking_User = async (req, res) => {
    const body = req.body;
    const User_Id = req.user_id;

    const { success } = User_Create_Booking_Schema.safeParse(body);
    if(!success){
        return res.status(400).json({
            msg: "You have entered invalid inputs"
        })
    };

    const User_Found = await Users.findOne({ user_id: User_Id });
    if(!User_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    const Service_Provider_Found = await Service_Providers.findOne({ service_provider_id: body.service_provider_id });
    if(!Service_Provider_Found){
        return res.status(400).json({
            msg: "Service provider doesn't exist. Please find another one."
        })
    };

    // Checking service provider's available preference on that day and time slot?
    if(!Service_Provider_Found.appointments.availability_preference.days_working.includes(body.date_timing_details.slot_day)){
        if(!Service_Provider_Found.appointments.availability_preference.slots_working_per_day.includes(body.date_timing_details.slot_time)){
            return res.status(400).json({
                msg: "Service provider isn't available on that day and time."
            })
        }
        else {
            return res.status(400).json({
                msg: "Service provider is available on that time, but not day."
            })
        }
    };

    // Checking if service provider is already booked on that date, day and time?
    for(let i=0; i<Service_Provider_Found.appointments.appointments_booked.length; i++){
        if(Service_Provider_Found.appointments.appointments_booked[i].date.includes(body.date_timing_details.date)){
            for(let k=0; k<Service_Provider_Found.appointments.appointments_booked[i].orders.length; k++){
              const Order_Found =  await Orders.findOne({ order_id: Service_Provider_Found.appointments.appointments_booked[i].orders[k] });
              const Slot_Day = Order_Found.date_timing_details.slot_day;
              const Slot_Time = Order_Found.date_timing_details.slot_time
              if(Slot_Day.includes(body.date_timing_details.slot_day) && Slot_Time.includes(body.date_timing_details.slot_time)){
                return res.status(400).json({
                    msg: `Selected slots are already booked at ${Slot_Time}, ${Slot_Day}, ${body.date_timing_details.date}`
                });
              }; 
        };
    };

    // service_fee, platform fee, tax calc, total calc
    const service_fee = Service_Provider_Found.service_fee;
    const platform_fee = 20;
    const tax = (service_fee + platform_fee) * 18/100;
    const total = service_fee + platform_fee + tax;

    const Order_Id = await GenerateUniqueId("order");

    const New_Order = await Orders.create({
        order_id: Order_Id,
        user_id: User_Id,
        service_provider_id: body.service_provider_id,
        service_provided: Service_Provider_Found.service_provided,
        service_fee: Service_Provider_Found.service_fee,
        platform_fee: platform_fee,
        tax: tax,
        total: total,
        date_timing_details: body.date_timing_details,
        location: body.location,
        order_status: Order_Statuses[0],
        appointment_status: Appointment_Statuses[0]
    });

    // Now reflecting this new order on User and Service provider collectiona

    // User - New Order
    const Booking_Id = Order_Id;
    const Update_User_On_Booking = await Users.updateOne({ user_id: User_Id }, { $push: { bookings: Booking_Id }});

    // Service Provider - New Order
    const Appointment_Id = Order_Id;
    const Slot_Date = body.date_timing_details.date;

    // Checking if appointments exists for that date
    let Update_Service_Provider_On_Appointment;
    let Date_Exists = false;

    for(let i=0; i<Service_Provider_Found.appointments.appointments_booked.length; i++){
        if(Service_Provider_Found.appointments.appointments_booked[i].date === Slot_Date){
            Date_Exists = true;
            Update_Service_Provider_On_Appointment = await Service_Providers.updateOne({ service_provider_id: body.service_provider_id, 'appointments.appointments_booked.date': Slot_Date }, { $push: {
                'appointments.appointments_booked.$.orders': Order_Id
    }})
        } 
    }

    if(!Date_Exists){
        Update_Service_Provider_On_Appointment = await Service_Providers.updateOne({ service_provider_id: body.service_provider_id }, { $push: { 'appointments.appointments_booked': {
                date: Slot_Date,
                orders: [Order_Id]
    }}});
    };

    return res.status(201).json({
        msg: `Your order has been created at Order Id: ${Order_Id}`,
        Order: {
        order_id: New_Order.order_id,
        user_id: New_Order.user_id,
        service_provider_id: New_Order.service_provider_id,
        service_provided: New_Order.service_provided,
        service_fee: New_Order.service_fee,
        platform_fee: New_Order.platform_fee,
        tax: New_Order.tax,
        total: New_Order.total,
        date_timing_details: New_Order.date_timing_details,
        location: New_Order.location,
        order_status: New_Order.order_status,
        appointment_status: New_Order.appointment_status
        }
    });
};
};

export default Create_Booking_User;