"use client";

import Link from "next/link";
import { FaHeart } from "react-icons/fa6";
import { useCart } from "../context/CartContext";
import axios from "axios";
import {useState, useEffect} from "react";

type Product = {
  readonly id: string;
  readonly name: string;
  readonly brand: string;
  readonly category: string;
  readonly type: string;
  readonly price: number;
  readonly currency: string;
  readonly description: string;
  readonly ingredients: string[];
  readonly volume_ml: number;
  readonly rating: number;
  readonly reviews_count: number;
  readonly availability: "In Stock" | "Out of Stock";
  readonly image_url: string;
  readonly related_img: string[];
};

const List = () =>{
    const {addToCart} = useCart();
    const [productsData, setProductsData] = useState<Product []>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
       setLoading(true);
       axios.get<Product []>("api/products_data")
       .then((res) => setProductsData(res.data))
       .catch((err) => console.error(err));
       setLoading(false);
    },[])


    console.log("productsData",productsData);

    return(
        <div className="p-5">
            <div className="flex justify-center items-center gap-5 flex-wrap">
                {
                   productsData.map(({id,image_url, name, description, brand}) => (
                    <div key={id} className=" w-[400px] h-[410px] relative shadow-lg p-3 flex flex-col">
                        <div className="w-full h-[200px]"> <img src={image_url} className="w-full h-full object-cover" /> </div>
                        <div className="flex flex-col gap-2 mt-3 flex-1">
                            <div className="flex justify-between items-center ">
                                 <h2 className="font-bold text-xl">{name}</h2>
                                 <p className="text-pink-700">{brand}</p>
                            </div>
                            <p className="">{description}</p>
                        </div>
                        <div className="flex justify-between mb-2">
                            <Link href={`/view_product/${id}`} className="btn-cart">View</Link>
                            <Link href="/buy_now" className="btn">Buy Now</Link>
                        </div>
                        <button className="btn-cart absolute top-4 right-4" onClick={() => addToCart(id)}><FaHeart /> </button>
                    </div>
                   ))
                }
            </div>
        </div>
    )
}

export default List;