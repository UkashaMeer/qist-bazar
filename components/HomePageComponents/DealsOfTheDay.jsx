"use client";
import React, { useState, useEffect } from 'react';
import { ProductCard } from '../ProductCard';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const deals = [
    {
        id: 1,
        title: "Tecno Spark 40C",
        specs: "4GB-128GB",
        advancePrice: 3900,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1763371928972.webp&w=1920&q=75" // Placeholder or actual if lucky
    },
    {
        id: 2,
        title: "Itel City 100",
        specs: "6GB-128GB",
        advancePrice: 3900,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1763371982995.webp&w=1920&q=75"
    },
    {
        id: 3,
        title: "United 70CC",
        specs: "Motorbike",
        advancePrice: 24900,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1763372030785.jpg&w=1920&q=75"
    },
    {
        id: 4,
        title: "Samsung A07",
        specs: "6GB-128GB",
        advancePrice: 5900,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1763384473457.jpg&w=1920&q=75"
    },
    {
        id: 5,
        title: "Itel Super S26 Ultra",
        specs: "8GB-256GB",
        advancePrice: 6900,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1763372078840.jpg&w=1920&q=75"
    },
    {
        id: 6,
        title: "Infinix Hot 40",
        specs: "8GB-256GB",
        advancePrice: 5500,
        image: "https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1763372116625.jpg&w=1920&q=75"
    }
];

export const DealsOfTheDay = () => {
    const [timeLeft, setTimeLeft] = useState(18 * 3600 + 27); // 18 hours 27 seconds for demo

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <section className="w-full max-w-[1400px] mx-auto py-8 px-4 md:px-8">
            <div className="flex items-center gap-6 mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Deals of the Day</h2>
                <div className="bg-red-600 text-white px-3 py-1 text-sm md:text-base font-bold rounded-sm shadow-sm">
                    Ends in: {formatTime(timeLeft)}
                </div>
            </div>

            <Carousel
                opts={{
                    align: "start",
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                    {deals.map((deal) => (
                        <CarouselItem key={deal.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5 xl:basis-1/5">
                            <ProductCard
                                image={deal.image}
                                title={deal.title}
                                specs={deal.specs}
                                advancePrice={deal.advancePrice}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex -left-4 w-10 h-10 bg-white border-gray-200 hover:bg-gray-50 text-gray-600 shadow-md" />
                <CarouselNext className="hidden md:flex -right-4 w-10 h-10 bg-white border-gray-200 hover:bg-gray-50 text-gray-600 shadow-md" />
            </Carousel>
        </section>
    );
};
