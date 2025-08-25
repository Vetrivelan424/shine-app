"use client";

import { FaTrash } from "react-icons/fa6";
import { useCart } from "../context/CartContext";
import {FaMinusSquare, FaPlusSquare } from "react-icons/fa";
import { useState } from "react";


const CartList = () => {
    const {cart, removeFromCart} = useCart();
    const [count, setCount] = useState<number>(0);

    return (
        <div className="px-16 py-5 flex justify-start flex-wrap gap-4">
             {cart.map((item) => 
              (
                <div key={item.id} className="relative flex justify-start w-[420px] items-center gap-4 p-3 bg-zinc-50 shadow-md rounded-lg">
                    <div className="w-[150px] h-[150px]">
                        <img className="w-full h-full object-cover" src={item.image_url} />
                    </div>
                    <div className="flex flex-col justify-start items-start gap-2"> 
                        <h3 className="font-bold text-lg ">{item.name}</h3>
                        <p className={`text-sm ${item.availability == 'In Stock' ? 'text-green-800 ' : 'text-red-800'}`}>{item.availability}</p>
                        <p className="flex-1">${item.price} </p>
                        <button className="hover:text-pink-500 mt-3" onClick={() => removeFromCart(item.id)}><FaTrash fontSize={14} /></button>
                    </div>
                     <div className="absolute bottom-6 right-5 flex gap-1">
                             <button className="" onClick={() => {count > 0 && setCount(count - 1)}}><FaMinusSquare fill="red" /></button>
                             <p className="w-[20px] text-center">{count}</p>
                             <button className="" onClick={() => setCount(count + 1 )}><FaPlusSquare fill="green" /></button>
                     </div>
                </div>
              )
              )}
        </div>
    )
}

export default CartList;