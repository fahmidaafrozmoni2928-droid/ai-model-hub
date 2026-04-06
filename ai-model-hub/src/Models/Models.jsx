import React, { use } from "react";
import ModelCard from "../ModelCard/ModelCard";

const Models = ({modelsPromise, carts, setCarts}) => {
    const models = use(modelsPromise)
    console.log(models);
    return (
        <div className="pt-30  ">
            <div className="pt-30 w-11/12 mx-auto pl-120">
           < h2 className="text-5xl font-bold">Choose Your AI Model</h2>
           <p className="text-gray-500">One subscription gives you access to all frontier AI models</p>
              </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-20 mx-auto container justify-items-center gap-6  ">
           { models.map(model =>
           <ModelCard model={model} carts={carts} setCarts={setCarts}></ModelCard>
             )}
         </div>  
        </div>

    )
}
export default Models;