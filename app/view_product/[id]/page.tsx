"use client";

import { useParams } from "next/navigation";
import products_data from "../../list/product_data";
import { FaStar } from "react-icons/fa6";

const View = () => {
    const {id} = useParams();
    const product = products_data.find(p => p.id == id);

    return(
        <div className="px-10  flex justify-center items-center mt-10">
            {
                product &&
                <div className="flex justify-center items-center w-full h-full gap-5">
                    <div className="flex flex-col gap-4 shadow-md p-2">
                        <div className="h-[400px] w-[450px]"><img className="h-full w-full object-cover" src={product.image_url} /></div>
                        <div className="flex justify-between items-center gap-4">
                            {
                                product.related_img.map((img, index) =>(
                                    <div key={index} className="h-[100px] w-[100px] ">
                                        <img className="h-full w-full object-cover " src={img} alt="product_img" />
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-start gap-4">
                        <div className="flex justify-center items-center gap-3">
                           <h1 className="text-3xl">{product.name}</h1>
                           <p className={`border px-2 rounded-2xl text-sm ${product.availability == 'In Stock' ? 'bg-blue-300  border-blue-800 ' : 'bg-red-300 border-red-800'}`}>{product.availability}</p>
                        </div>
                        <div className="flex justify-start items-center gap-5">
                            <p className="text-bold border border-pink-500 p-2 rounded-3xl bg-pink-500 text-white">{product.brand}</p>
                            <p className="text-bold border border-pink-800 p-2 rounded-3xl bg-pink-100 text-pink-800">{product.category}</p>
                            <p className="text-bold border border-pink-300 p-2 rounded-3xl bg-pink-300 text-white">{product.type}</p>
                        </div>
                        <p className="text-lg max-w-[500px]">{product.description}</p>
                        <div>
                        <p className="text-xl mb-3">Ingredients</p>
                            <ul>
                            {
                            product.ingredients.map((list, index) => (
                                 <li key={index} className="flex justify-start items-center gap-2"> <span>{list}</span></li>
                            ))
                            }
                            </ul>
                        </div>
                        <p className="flex gap-2 justify-start items-center">
                            <FaStar fill="pink" fontSize={18} />
                            <FaStar fill="pink" fontSize={18} />
                            <FaStar fill="pink" fontSize={18} />
                            <FaStar fill="pink" fontSize={18} />
                            <FaStar fill="pink" fontSize={18} />
                            <span className="text-lg">{product.rating}</span>
                        </p>
                        <div className="flex justify-start items-center gap-5">
                            <button className="btn w-[150px]">Add to cart</button>
                            <button className="btn w-[150px]">Buy now</button>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default View;