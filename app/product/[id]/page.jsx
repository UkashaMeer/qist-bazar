'use client';

import React, { useState } from 'react';
import {
    Globe,
    UserCheck,
    FileText,
    CreditCard,
    Share2,
    Facebook,
    Twitter,
    Linkedin
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

// Mock Data
const product = {
    id: 'itel-city-100',
    title: 'Itel City 100 | 6GB-128GB |',
    description: 'Buy Itel City 100 | 6GB-128GB on easy monthly installments. Low Down-Payment with Company Warranty and FREE & Fast Delivery. Choose your installment plan now!',
    vendor: 'QistBazaar',
    images: [
        'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1763371982995.webp&w=1920&q=75',
        'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FproductImages%2Fproduct_1705646199859.webp&w=1920&q=75',
    ],
    installmentPlans: [
        {
            id: 1,
            name: "Plan 1",
            monthly: 2950,
            months: 12,
            advance: 3900
        }
    ],
    categories: ['Mobiles', 'Deal of the day', 'Special Offer', 'Itel', 'Super Special Offer'],
    amenities: [
        { icon: Globe, text: "Company Warranty" },
        { icon: UserCheck, text: "Easy Verification Process" },
        { icon: FileText, text: "No Documentation Charges." },
        { icon: CreditCard, text: "No Bank Account / Card Required" },
    ],
    specs: {
        General: [
            { label: "Release Date", value: "29 Apr 2025" },
            { label: "SIM Support", value: "Dual Sim" },
            { label: "Phone Dimensions", value: "167.69 x 77.47 x 7.65mm" },
            { label: "Phone Weight", value: "185g" },
            { label: "Operating System", value: "Android 14" },
        ],
        Display: [
            { label: "Screen Size", value: "6.75 inches" },
            { label: "Screen Resolution", value: "720 x 1600 pixels" },
            { label: "Screen Type", value: "HD+ D High Brightness Display" },
            { label: "Screen Protection", value: "N/A" },
        ],
        Memory: [
            { label: "Internal Memory", value: "128GB" },
            { label: "RAM", value: "18GB (6+12) GB RAM with Memory Fusion" },
            { label: "Card Slot", value: "N/A" },
        ],
        Performance: [
            { label: "Processor", value: "Unisoc T7250 Chipset" },
            { label: "GPU", value: "N/A" },
        ],
        Battery: [
            { label: "Type", value: "5200mAh" },
        ],
        Camera: [
            { label: "Front Camera", value: "8MP" },
            { label: "Front Flash Light", value: "Yes" },
            { label: "Back Camera", value: "13MP Rear Camera" },
        ]
    },
    faqs: [
        {
            id: "item-1",
            question: "1. What is the Itel City 100 Price in Pakistan on installment",
            answer: "We are offering Itel City 100 on best Price in Pakistan on installments, select any plan from our website and get product at your door step"
        },
        {
            id: "item-2",
            question: "2. How Qistbazaar offering Itel City 100 on best price in Pakistan ?",
            answer: "We source directly from manufacturers to ensure the best prices for our customers."
        },
        {
            id: "item-3",
            question: "3. Can i change my order ?",
            answer: "Yes, you can change your order before it is dispatched by contacting our support team."
        },
        {
            id: "item-4",
            question: "4. Does QistBazaar have any physical stores/location?",
            answer: "Yes, we have multiple physical centers. Please check our contact page for locations."
        }
    ]
};

const similarProducts = [
    {
        id: 'iphone-15',
        title: 'iPhone 15 128GB (Box Pack) PTA Approved',
        specs: '128GB',
        advancePrice: 64900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480548845.webp&w=1920&q=75'
    },
    {
        id: 'iphone-14',
        title: 'iPhone 14 128GB (Box Pack) PTA Approved',
        specs: '128GB',
        advancePrice: 48900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480356228.webp&w=1920&q=75'
    },
    {
        id: 'iphone-13',
        title: 'iPhone 13 128GB (Box Pack) | PTA Approved',
        specs: '128GB',
        advancePrice: 39900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480087432.webp&w=1920&q=75'
    },
    {
        id: 'oppo-a6',
        title: 'OPPO A6 PRO | 8GB-256 gb',
        specs: '8GB-256GB',
        advancePrice: 15900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766046014986.webp&w=1920&q=75'
    },
    {
        id: 'redmi-a5',
        title: 'Redmi A5 | 4GB-64Gb',
        specs: '4GB-64GB',
        advancePrice: 4900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1765977073095.webp&w=1920&q=75'
    }
];

import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function ProductPage({ params }) {
    const [selectedPlan, setSelectedPlan] = useState(product.installmentPlans[0].id);
    const [mainImage, setMainImage] = useState(product.images[0]);
    const { addToCart } = useCart();
    const router = useRouter();

    const handleAddToCart = () => {
        const plan = product.installmentPlans.find(p => p.id === selectedPlan);
        addToCart({
            ...product,
            image: product.images[0],
            planId: plan.id,
            planName: plan.name,
            monthly: plan.monthly,
            months: plan.months,
            advance: plan.advance
        });
        router.push('/cart');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 max-w-[1400px]">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Main Content Area (9 cols) */}
                    <div className="lg:col-span-9 space-y-12">

                        {/* Top Section: Images & Details */}
                        <div className="grid grid-cols-1 lg:grid-cols-9 gap-8">
                            {/* Images (4 cols of 9) */}
                            <div className="lg:col-span-4 flex gap-4">
                                <div className="flex flex-col gap-3">
                                    {product.images.map((img, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => setMainImage(img)}
                                            className={`w-16 h-16 border rounded-md cursor-pointer overflow-hidden ${mainImage === img ? 'border-primary ring-2 ring-primary/20' : 'border-gray-200 hover:border-gray-300'}`}
                                        >
                                            <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-contain bg-white" />
                                        </div>
                                    ))}
                                </div>
                                <div className="flex-1 bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-center relative overflow-hidden h-[400px] lg:h-[500px]">
                                    <div className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-sm border">
                                        <span className="text-xs font-bold text-gray-500 px-2">itel</span>
                                    </div>
                                    <img src={mainImage} alt={product.title} className="max-w-full max-h-full object-contain" />
                                </div>
                            </div>

                            {/* Details (5 cols of 9) */}
                            <div className="lg:col-span-5 space-y-6">
                                <div>
                                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">{product.title}</h1>
                                    <div className="h-px bg-gray-200 w-full my-4" />
                                    <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                                        {product.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <span>Sold And Delivered By</span>
                                    <span className="font-bold text-red-600 text-lg flex items-center">
                                        Qist<span className="text-primary">Bazaar</span>
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-primary font-bold text-lg mb-4">Select Your Installment Plan</h3>
                                    <div className="space-y-3">
                                        {product.installmentPlans.map((plan) => (
                                            <label
                                                key={plan.id}
                                                className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-all ${selectedPlan === plan.id ? 'border-primary shadow-sm bg-blue-50/10' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="installment_plan"
                                                    checked={selectedPlan === plan.id}
                                                    onChange={() => setSelectedPlan(plan.id)}
                                                    className="mt-1 w-4 h-4 text-primary border-gray-300 focus:ring-primary"
                                                />
                                                <div>
                                                    <p className="font-semibold text-gray-800">{plan.name}</p>
                                                    <div className="text-sm mt-1 text-gray-700">
                                                        <span className="font-bold">Rs {plan.monthly.toLocaleString()}</span> x {plan.months} months
                                                    </div>
                                                    <div className="text-sm text-gray-700">
                                                        Rs {plan.advance.toLocaleString()} <span className="font-bold text-red-600">Advance</span>
                                                    </div>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <Button
                                    onClick={handleAddToCart}
                                    className="w-32 bg-[#5B7CBA] hover:bg-[#4A69A0] text-white font-semibold py-6 rounded-md text-lg"
                                >
                                    Add to Cart
                                </Button>

                                <div className="space-y-4 pt-4">
                                    <div className="text-sm">
                                        <span className="text-gray-500">Categories: </span>
                                        <span className="text-cyan-500 space-x-1">
                                            {product.categories.map((cat, i) => (
                                                <React.Fragment key={i}>
                                                    <a href="#" className="hover:underline">{cat}</a>
                                                    {i < product.categories.length - 1 && ', '}
                                                </React.Fragment>
                                            ))}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button size="icon" className="bg-[#3b5998] hover:bg-[#2d4373] text-white rounded w-9 h-9">
                                            <Facebook size={18} />
                                        </Button>
                                        <Button size="icon" className="bg-[#1DA1F2] hover:bg-[#0c85d0] text-white rounded w-9 h-9">
                                            <Twitter size={18} />
                                        </Button>
                                        <Button size="icon" className="bg-[#25D366] hover:bg-[#128c7e] text-white rounded w-9 h-9">
                                            <div className="font-bold text-xs">WH</div>
                                        </Button>
                                        <Button size="icon" className="bg-[#0077b5] hover:bg-[#005582] text-white rounded w-9 h-9">
                                            <Linkedin size={18} />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description Tabs */}
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                            <Tabs defaultValue="description" className="w-full">
                                <TabsList className="bg-transparent h-auto p-0 gap-6 border-b border-gray-200 w-full justify-start rounded-none mb-6">
                                    <TabsTrigger
                                        value="description"
                                        className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-2 text-base font-bold text-gray-500"
                                    >
                                        Description
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value="faqs"
                                        className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 py-2 text-base font-bold text-gray-500"
                                    >
                                        FAQs
                                    </TabsTrigger>
                                </TabsList>
                                <TabsContent value="description" className="mt-0">
                                    <div className="space-y-8">
                                        {Object.entries(product.specs).map(([section, items]) => (
                                            <div key={section}>
                                                <h4 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-wider">{section} Features</h4>
                                                <div className="space-y-0 text-sm">
                                                    {items.map((item, idx) => (
                                                        <div key={idx} className="flex border-b border-gray-100 py-3 last:border-0 hover:bg-gray-50">
                                                            <div className="w-1/3 font-bold text-gray-800">{item.label}</div>
                                                            <div className="w-2/3 text-gray-600">{item.value}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </TabsContent>
                                <TabsContent value="faqs">
                                    <div className="space-y-4">
                                        <p className="text-gray-600 text-sm mb-6">
                                            Below are frequently asked questions, you may find the answer for yourself
                                        </p>
                                        <Accordion type="single" collapsible className="w-full space-y-4" defaultValue="item-1">
                                            {product.faqs.map((faq) => (
                                                <AccordionItem
                                                    key={faq.id}
                                                    value={faq.id}
                                                    className="border rounded-md overflow-hidden bg-[#f3f3f3] data-[state=open]:border-[#008fe2] data-[state=open]:bg-[#F0FAFF] transition-all"
                                                >
                                                    <AccordionTrigger className="px-4 py-3 hover:no-underline [&[data-state=open]]:text-[#008fe2] text-gray-800 font-bold text-sm md:text-base">
                                                        {faq.question}
                                                    </AccordionTrigger>
                                                    <AccordionContent className="px-4 pb-4 pt-1 text-gray-600">
                                                        {faq.answer}
                                                    </AccordionContent>
                                                </AccordionItem>
                                            ))}
                                        </Accordion>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>

                    {/* Right Column: Sidebar (3 cols) */}
                    <div className="lg:col-span-3 space-y-8">
                        {/* Benefits Box */}
                        <div className="bg-gray-100 rounded-lg p-6 space-y-4">
                            {product.amenities.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <item.icon className="w-5 h-5 text-gray-700 shrink-0 mt-0.5" strokeWidth={1.5} />
                                    <span className="text-sm font-medium text-gray-700">{item.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* Same Brand Sidebar */}
                        <div className="border border-gray-200 bg-white rounded-lg overflow-hidden">
                            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                                <h3 className="font-bold text-gray-800">Same Brand</h3>
                            </div>
                            <div className=" divide-y divide-gray-100">
                                {similarProducts.slice(0, 2).map((prod) => (
                                    <div key={prod.id} className="p-4 hover:bg-gray-50 transition-colors">
                                        <div className="aspect-[4/5] mb-4 bg-white rounded-md overflow-hidden flex items-center justify-center p-2">
                                            <img src={prod.image} alt={prod.title} className="max-w-full max-h-full object-contain" />
                                        </div>
                                        <div className="text-center">
                                            <h4 className="text-sm text-blue-500 hover:text-blue-600 font-medium leading-tight mb-2 line-clamp-2">
                                                {prod.title}
                                            </h4>
                                            <div className="text-sm font-bold text-gray-900 mb-1">Rs. {prod.advancePrice.toLocaleString()} <span className="text-red-600">Advance</span></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                <div className="mt-16">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Related products</h2>
                    <Carousel
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="-ml-2 md:-ml-4">
                            {similarProducts.map((prod) => (
                                <CarouselItem key={prod.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                                    <ProductCard
                                        image={prod.image}
                                        title={prod.title}
                                        specs={prod.specs}
                                        advancePrice={prod.advancePrice}
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex -left-4" />
                        <CarouselNext className="hidden md:flex -right-4" />
                    </Carousel>
                </div>

            </div>
        </div>
    );
}
