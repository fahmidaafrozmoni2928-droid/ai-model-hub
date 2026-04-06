import React, { useState } from "react";
import { toast } from "react-toastify";

const ModelCard = ({model, carts, setCarts}) => {

    const [subscribed, setSubscribed] = useState(false);
    const handleSubscription = () => {
        setSubscribed(true)
        setCarts([...carts, model])
        toast.success("Item added to cart!")
    }
    return (
      

<div key={model.id} className="shadow-lg rounded-lg border border-zinc-100 overflow-hidden">
                
                <div className="flex justify-center h-56 bg-zinc-200">
                    <img className="w-40 h-40 ml-4 object-contain" src={model.image} alt={model.image}></img>
                </div>

                <div>
                    <h2 className="text-2xl font-bold ml-4">{model.title}</h2>
                    <p className="text-gray-600 ml-4">{model.description}</p>
                    <div className="font-bold ml-4">${model.price}/month</div>
                </div>
               <div className="pt-10 px-3">
                <button onClick={handleSubscription} className="btn text-white bg-red-500 rounded w-full ">{subscribed ? "Subscribed" : "Subscribe Now"}</button>
              </div>
                  </div>
    )
}
export default ModelCard;