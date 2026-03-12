"use client"
import { X } from "lucide-react"
import { useState } from "react"
import { Button } from "../ui/button"

export const Cart = () => {
    const [productExits, setProductExists] = useState(true)
    const [isCartOpen, setIsCartOpen] = useState(false)
    return(
        <div className="relative z-50">
            <div className="relative cursor-pointer" onClick={() => setIsCartOpen((prev) => !prev)}>
                <img src="/cart.svg" width="32px" alt="" />
                <span className="bg-[#1D34A5] text-white px-2 py-[2px] rounded-full text-sm font-[500] absolute bottom-[-15px] right-[-3px]">0</span>
            </div>
            <div className={`${isCartOpen ? 'opacity-100 mt-0' : 'opacity-0 mt-10'} transition-all duration-200 absolute w-[380px] top-[56px] right-0 bg-white border-1 border-solid border-[#d3d3d3] p-4`}>
                {
                    productExits ? (
                        <div>
                            <div>
                                <div className="flex gap-4 relative">
                                    <img src="/product.webp" className="w-[60px] object-cover" alt="" />
                                    <div>   
                                        <h6 className="text-[#1D34A5] text-sm">Tecno Spark 30C | 6GB-128 GB</h6>
                                        <span className={`text-sm`}>Rs.3900 x 1</span>
                                    </div>
                                    <X className="absolute right-0 top-0 cursor-pointer" width="24px" color="black" strokeWidth={1} onClick={() => setIsCartOpen((prev) => !prev)} />
                                </div>
                            </div>
                            <div className="w-full mt-12">
                                <div className="flex items-center justify-between">
                                    <span className="text-[18px] font-[600] ">Advance Total:</span>
                                    <span className="text-[18px] font-[600] text-[#E62E2D]">Rs. 3,900</span>
                                </div>
                                <div className="flex flex-nowrap items-center space-between gap-2 mt-4">
                                    <Button className="flex-1 py-[22px] px-[30px] font-semibold">Search</Button>
                                    <Button className="flex-1 py-[22px] px-[30px] font-semibold">Search</Button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <span className="text-sm">No Item Found!</span>
                    )
                }
            </div>
        </div>
    )
}