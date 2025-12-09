import Service_Providers from "../../models/Service-Providers/service-provider.model.js";

const Get_Service_Provider = async (req, res) => {
    const Service_Provider_Id = req.service_provider_id;

    const Service_Provider_Found = await Service_Providers.findOne({ service_provider_id: Service_Provider_Id });
    if(!Service_Provider_Found){
        return res.status(400).json({
            msg: "Your account doesn't exists, Sign Up!"
        })
    };

    return res.status(200).json({
        service_provider_id: Service_Provider_Found.service_provider_id,
        first_name: Service_Provider_Found.first_name,
        last_name: Service_Provider_Found.last_name,
        email: Service_Provider_Found.email,
        phone: Service_Provider_Found.phone,
        location: Service_Provider_Found.location,
        service_provided: Service_Provider_Found.service_provided,
        service_fee: Service_Provider_Found.service_fee,
        appointments: Service_Provider_Found.appointments,
        rating: Service_Provider_Found.rating,
        rating_count: Service_Provider_Found.rating_count,
        status: Service_Provider_Found.status
    });
}

export default Get_Service_Provider;