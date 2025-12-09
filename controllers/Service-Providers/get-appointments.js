import Orders from "../../models/Orders/order.model.js";
import Service_Providers from "../../models/Service-Providers/service-provider.model.js";

const Get_Appointments_Service_Provider = async (req, res) => {
    const Service_Provider_Id = req.service_provider_id;

    const Service_Provider_Found = await Service_Providers.findOne({ service_provider_id: Service_Provider_Id });
    if(!Service_Provider_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    const Appointments_Booked = Service_Provider_Found.appointments.appointments_booked;

    if(Appointments_Booked.length === 0){
        return res.status(400).json({
            msg: "You have no appointments right row."
        })
    };

    let All_Appointments = [];

    for(let i=0; i<Appointments_Booked.length; i++){
        for(let k=0; k<Appointments_Booked[i].orders.length; k++){
            const Appointment = await Orders.findOne({ order_id: Appointments_Booked[i].orders[k] });
            All_Appointments.push(Appointment);
        }; 
    };

    return res.status(200).json({
        msg: "You have the following appointments.",
        appointments: All_Appointments
    });
}

export default Get_Appointments_Service_Provider;