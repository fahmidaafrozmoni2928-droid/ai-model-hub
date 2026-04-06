import React from "react";

const Banner = () => {
    return (
        <div className="pt-30 w-11/12 mx-auto pl-90 space-y-2">
          <button className="btn rounded-full text-red-500 bg-red-50 ">Frontier AI Models</button>
          <h1 className="text-red-500 text-4xl font-bold">One Subscription.</h1>
          <h1 className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent text-4xl font-bold">All the AIs You Need</h1>
          
          <p className="line-clamp-3 w-90">Experience the full spectrum of frontier intelligence-all the most advanced AI models, unified under a single, powerful subscription.</p>

          <button className="btn rounded text-white bg-red-600">Get Unlimited Access</button>

          <ul className="flex space-x-6">
            <li> 50+ Frontier Models</li>
            <li>No Usage Limits</li>
            <li>Cancel Anytime</li>
          </ul>
        </div>
    )
}
export default Banner;