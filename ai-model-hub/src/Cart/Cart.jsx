import React from "react";

const Cart = ({carts, setCarts}) => {
    const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);
    console.log(totalPrice);

    const handlePayment = () => {
        setCarts([]);
    }

    const handleDelete = (item) => {
        const filteredArray = carts.filter(c => c.id !== item.id);
        console.log(filteredArray);
        setCarts(filteredArray);
    }
    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Your Cart</h1>

            {
                carts.length === 0 ? <p className="text-5xl text-center">Cart is empty</p> :
                <>
                 <div className="space-y-5 mt-4">
            {
                carts.map(item => <div key={item.id} className="flex items-center justify-between border rounded-lg p-3">

                    <div className="flex items-center gap-6">
                     <div>
                        <img className="h-20 w-20 object-contain" src={item.image}></img>
                     </div>
                     <div>
                        <h2 className="text-2xl font-bold">{item.title}</h2>
                     </div>
                     </div>
                     <div className="flex gap-10">
                     <div className="text-2xl font-bold">${item.price}/monthly</div>

                     <button onClick={() => handleDelete(item)} className="btn">X</button>
                     </div>
                </div>)
            }
            </div>
                </>
            }
            
           

            <div className="flex justify-between rounded-lg mt-5 bg-black text-white p-5 text-3xl ">
                <div>Total</div>
                <div>{totalPrice}</div>
            </div>

            <button onClick={handlePayment} className="btn bg-red-500 text-white rounded-lg w-full mt-5 text-2xl">Proceed to Checkout</button>
        </div>
    )
}
export default Cart;