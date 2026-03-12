'use client';

import React, { useState, useEffect } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { Slider } from "@/components/ui/slider";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Grid, List, Search, Filter } from 'lucide-react';

const categories = [
    {
        name: "Home Appliances",
        subcategories: ["Washing Machine", "Refrigerators", "Air Conditioners", "Microwaves"]
    },
    {
        name: "Mobiles & Tablets",
        subcategories: ["Smart Phones", "Tablets", "Accessories"]
    },
    {
        name: "Laptops & Computers",
        subcategories: ["Gaming Laptops", "Office Laptops", "MacBooks"]
    },
    {
        name: "LED TV",
        subcategories: ["Smart TV", "Android TV", "4K TV"]
    },
    {
        name: "Kitchen Appliances",
        subcategories: ["Blenders", "Juicers", "Food Processors"]
    }
];

const mockProducts = [
    {
        id: 'itel-city-100',
        title: 'Itel City 100 | 6GB-128GB',
        specs: '6GB-128GB',
        advancePrice: 1000,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1763371982995.webp&w=1920&q=75',
        category: "Smart Phones"
    },
    {
        id: 'hand-mixer-wf-9601',
        title: 'Hand Mixer WF-9601',
        specs: 'Westpoint',
        advancePrice: 1000,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1761312387891.webp&w=1920&q=75',
        category: "Kitchen Appliances"
    },
    {
        id: 'hand-mixer-wf-9201',
        title: 'Hand Mixer WF - 9201',
        specs: 'Westpoint',
        advancePrice: 1000,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1760337906896.webp&w=1920&q=75',
        category: "Kitchen Appliances"
    },
    {
        id: 'citrus-juicer-wf-545',
        title: 'Citrus Juicer WF-545',
        specs: 'Westpoint',
        advancePrice: 1000,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1744946381628.png&w=1920&q=75',
        category: "Kitchen Appliances"
    },
    {
        id: 'dry-iron-ag-2078',
        title: 'Anex | AG-2078 | Dry Iron With Spray',
        specs: 'Anex',
        advancePrice: 1050,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2Fimages%2FproductImage_1744276004096.png&w=1920&q=75',
        category: "Home Appliances"
    },
    {
        id: 'iphone-15',
        title: 'iPhone 15 128GB (Box Pack) PTA Approved',
        specs: '128GB',
        advancePrice: 64900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480548845.webp&w=1920&q=75',
        category: "Smart Phones"
    },
    {
        id: 'iphone-14',
        title: 'iPhone 14 128GB (Box Pack) PTA Approved',
        specs: '128GB',
        advancePrice: 48900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480356228.webp&w=1920&q=75',
        category: "Smart Phones"
    },
    {
        id: 'iphone-13',
        title: 'iPhone 13 128GB (Box Pack) | PTA Approved',
        specs: '128GB',
        advancePrice: 39900,
        image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fimages%2FproductImage_1766480087432.webp&w=1920&q=75',
        category: "Smart Phones"
    }
];

export default function ShopPage() {
    const [viewMode, setViewMode] = useState('grid');
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [sortBy, setSortBy] = useState("latest");
    const [filteredProducts, setFilteredProducts] = useState(mockProducts);
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    useEffect(() => {
        let results = [...mockProducts];

        // Filter by Price
        results = results.filter(p => p.advancePrice >= priceRange[0] && p.advancePrice <= priceRange[1]);

        // Filter by Search
        if (searchQuery) {
            results = results.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        // Sort
        if (sortBy === 'low-high') {
            results.sort((a, b) => a.advancePrice - b.advancePrice);
        } else if (sortBy === 'high-low') {
            results.sort((a, b) => b.advancePrice - a.advancePrice);
        }
        // 'latest' would ideally rely on a date field, we'll assume mockProducts is already sorted by latest for now or just random

        setFilteredProducts(results);
    }, [priceRange, sortBy, searchQuery]);


    return (
        <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
            <div className="container mx-auto px-4 max-w-[1400px]">

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar / Filters */}
                    <div className={`
                        lg:w-1/4 space-y-8
                        ${isMobileFiltersOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden lg:block'}
                    `}>
                        <div className="flex justify-between items-center lg:hidden mb-4">
                            <h2 className="text-xl font-bold">Filters</h2>
                            <Button variant="ghost" onClick={() => setIsMobileFiltersOpen(false)}>Close</Button>
                        </div>

                        {/* Price Filter */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-6 uppercase tracking-wider text-sm">By Price</h3>
                            <Slider
                                defaultValue={[0, 100000]}
                                max={100000}
                                step={1000}
                                value={priceRange}
                                onValueChange={setPriceRange}
                                className="mb-6"
                            />
                            <div className="flex justify-between items-center text-sm text-gray-600">
                                <span>Price: Rs {priceRange[0].toLocaleString()} - Rs {priceRange[1].toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Categories Filter */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-800 mb-4 uppercase tracking-wider text-sm">Categories</h3>
                            <Accordion type="single" collapsible className="w-full">
                                {categories.map((cat, idx) => (
                                    <AccordionItem key={idx} value={`item-${idx}`} className="border-b-0">
                                        <AccordionTrigger className="py-2 hover:no-underline hover:text-primary text-gray-600 font-normal">
                                            {cat.name}
                                        </AccordionTrigger>
                                        <AccordionContent>
                                            <ul className="pl-4 space-y-2 text-sm text-gray-500">
                                                {cat.subcategories.map((sub, sIdx) => (
                                                    <li key={sIdx} className="cursor-pointer hover:text-primary transition-colors">
                                                        {sub}
                                                    </li>
                                                ))}
                                            </ul>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">

                        {/* Header / Toolbar */}
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-4 w-full sm:w-auto">
                                <Button
                                    variant="outline"
                                    className="lg:hidden"
                                    onClick={() => setIsMobileFiltersOpen(true)}
                                >
                                    <Filter size={16} className="mr-2" /> Filters
                                </Button>
                                <p className="text-sm font-bold text-gray-600">
                                    <span className="text-gray-900">{filteredProducts.length}</span> Products found
                                </p>
                            </div>

                            <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
                                <Select value={sortBy} onValueChange={setSortBy}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Sort by latest" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="latest">Sort by latest</SelectItem>
                                        <SelectItem value="low-high">Price: Low to High</SelectItem>
                                        <SelectItem value="high-low">Price: High to Low</SelectItem>
                                    </SelectContent>
                                </Select>

                                <div className="flex bg-gray-100 p-1 rounded-md">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-gray-400 hover:text-gray-600'}`}
                                    >
                                        <Grid size={18} />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-gray-400 hover:text-gray-600'}`}
                                    >
                                        <List size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid/List */}
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        {...product}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-6 items-center hover:shadow-md transition-shadow">
                                        <div className="w-32 h-32 shrink-0 flex items-center justify-center p-2 bg-gray-50 rounded-lg">
                                            <img src={product.image} alt={product.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-gray-900 mb-1 leading-tight">{product.title}</h3>
                                            <p className="text-gray-500 text-sm mb-4">{product.specs}</p>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-xl font-bold text-gray-900">Rs. {product.advancePrice.toLocaleString()}</span>
                                                <span className="text-sm font-bold text-red-600">Advance</span>
                                            </div>
                                        </div>
                                        <Button className="bg-[#1D34A5] hover:bg-[#152782]">
                                            View Details
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-200">
                                <Search className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                                <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                                <p className="text-gray-500 mt-1">Try adjusting your filters or search query.</p>
                                <Button
                                    variant="link"
                                    onClick={() => {
                                        setPriceRange([0, 100000]);
                                        setSearchQuery("");
                                    }}
                                    className="mt-4 text-primary"
                                >
                                    Clear all filters
                                </Button>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
