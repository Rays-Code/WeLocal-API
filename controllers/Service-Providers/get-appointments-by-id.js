import Orders from "../../models/Orders/order.model.js";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";

const Get_Appointment_By_Id_Service_Provider = async (req, res) => {
    const Service_Provider_Id = req.service_provider_id;
    const Appointment_Id = req.params.appointment_id;

    const Service_Provider_Found = await Service_Providers.findOne({ service_provider_id: Service_Provider_Id });
        if(!Service_Provider_Found){
            return res.status(400).json({
                msg: "Your account doesn't exists, Sign Up!"
            })
        };

    if(!Appointment_Id){
        return res.status(400).json({
            msg: "Appointments Id is required."
        })
    };

    if(Service_Provider_Found.appointments.appointments_booked.length === 0){
        return res.status(400).json({
            msg: "You have no appointments right now."
        })
    };

    const Appointment_Found = await Orders.findOne({ order_id: Appointment_Id });
    if(!Appointment_Found){
        return res.status(400).json({
            msg: `You have no booking at Booking Id: ${Appointment_Id}`
        })
    };

    return res.status(200).json({
        msg: `You have the following booking for Booking Id: ${Appointment_Id}`,
        appointment: Appointment_Found
    });
};

export default Get_Appointment_By_Id_Service_Provider;