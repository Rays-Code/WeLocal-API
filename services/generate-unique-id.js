import Orders from "../models/Orders/order.model.js";
import Service_Providers from "../models/Service-Providers/service-provider.model.js";
import Users from "../models/Users/user.model.js";

const Roles = {
    USER: "user",
    SERVICE_PROVIDER: "service provider",
    ORDER: "order"
}

const GenerateUniqueId = async (role) => {
    if(!Object.values(Roles).includes(role)){
        throw new Error("Invalid role");
    }

    let UniqueId, exists;

    while(true){
        if(role === Roles.USER){
            UniqueId = "WL-UR" + Math.ceil(Math.random() * 1000000000000);
            exists = await Users.findOne({ user_id: UniqueId });
        }

        if(role === Roles.SERVICE_PROVIDER){
            UniqueId = "WL-SP" + Math.ceil(Math.random() * 1000000000000);
            exists = await Service_Providers.findOne({ service_provider_id: UniqueId })
        }

        if(role === Roles.ORDER){
            UniqueId = "WL-OD" + Math.ceil(Math.random() * 1000000000000);
            exists = await Orders.findOne({ order_id: UniqueId });
        }

        if(!exists) break;
    }

    return UniqueId;
}

export default GenerateUniqueId;