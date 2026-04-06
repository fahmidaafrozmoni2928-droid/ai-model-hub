
import { useState } from 'react';
import './App.css'
import Banner from './Banner/Banner'
import Models from './Models/Models';
import Navber from './Navber/Navber'
import Cart from './Cart/Cart';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const modelsPromise = fetch("/models.json").then(res => res.json());

function App() {
  const [activeTab, setActiveTab] = useState("model");
  const [carts, setCarts] = useState([]);
     
  return (
    <>
      
      <Navber></Navber>  
       <Banner></Banner>

      
       {/* name of each tab group should be unique */}
<div className="tabs tabs-box flex justify-center bg-transparent">
  <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Models" onClick={()=> setActiveTab("model")} defaultChecked />
  <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label={`Cart (${carts.length})`} onClick={()=> setActiveTab("cart")} />
  
</div>

    { activeTab === "model" &&
      <Models modelsPromise={modelsPromise} carts={carts} setCarts={setCarts}></Models>}
       
     {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts}></Cart>}
  </>
  )
}

export default App
