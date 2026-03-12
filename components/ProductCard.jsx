'use client';

import React from 'react';
import { Eye, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger,
} from "@/components/ui/dialog"

export const ProductCard = ({ image, title, specs, advancePrice }) => {
    return (
        <div className="group relative bg-white p-4 rounded-xl hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100 h-full flex flex-col justify-between overflow-hidden">
            {/* Image Area */}
            <div className="relative aspect-square mb-4 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                />

                {/* Actions Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    {/* Quick View Dialog */}
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button size="icon" variant="secondary" className="rounded-full shadow-md hover:scale-110 transition-transform bg-white hover:bg-white text-gray-700 hover:text-primary h-10 w-10">
                                <Eye size={20} />
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[800px] overflow-hidden">
                            <DialogHeader className="hidden">
                                <DialogTitle>{title}</DialogTitle>
                                <DialogDescription>{specs}</DialogDescription>
                            </DialogHeader>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8">
                                <div className="flex items-center justify-center bg-gray-50/50 p-8 h-[300px] md:h-[400px]">
                                    <img src={image} alt={title} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                                </div>
                                <div className="flex flex-col justify-center p-6 md:pr-8 space-y-6">
                                    <div>
                                        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                                        <p className="text-lg text-gray-500 mt-1">{specs}</p>
                                    </div>

                                    <div>
                                        <div className="flex items-baseline gap-3">
                                            <span className="text-3xl font-bold text-primary">Rs. {advancePrice.toLocaleString()}</span>
                                            <span className="text-sm font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-full">Advance Payment</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <h4 className="font-medium text-gray-900">Key Features</h4>
                                        <ul className="space-y-2 text-sm text-gray-600">
                                            <li className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                                                Easy Monthly Installments
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                                                Instant Approval Process
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                                                Official Warranty
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="pt-2">
                                        <Link href="#" className="w-full">
                                            <Button className="w-full py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90">
                                                View Full Details
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>

                    {/* Product Page Link */}
                    <Link href="/product/itel-city-100">
                        <Button size="icon" variant="secondary" className="rounded-full shadow-md hover:scale-110 transition-transform bg-white hover:bg-white text-gray-700 hover:text-primary h-10 w-10">
                            <ShoppingBag size={20} />
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Content */}
            <div className="space-y-1 text-center md:text-left relative z-10">
                <div className="flex items-baseline justify-center md:justify-start gap-2 mb-2">
                    <span className="text-lg font-bold text-gray-900">Rs. {advancePrice.toLocaleString()}</span>
                    <span className="text-sm font-bold text-red-600">Advance</span>
                </div>

                <Link href="/product/itel-city-100" className="block group-hover:text-primary transition-colors">
                    <h3 className="text-sm text-[#00AEEF] font-medium leading-tight line-clamp-2">
                        {title} <span className="text-gray-400">|</span> {specs}
                    </h3>
                </Link>
            </div>
        </div>
    );
};
