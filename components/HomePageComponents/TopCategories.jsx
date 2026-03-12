import React from 'react';

const categories = [
    { name: 'Mobiles', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1704404997920.jpg&w=1920&q=75' },
    { name: 'Laptops', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1704575943178.webp&w=1920&q=75' },
    { name: 'LED TV', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1704575989669.webp&w=1920&q=75' },
    { name: 'Water Dispenser', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1706687459848.png&w=1920&q=75' },
    { name: 'Deep Freezer', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1705460942592.jpg&w=1920&q=75' },
    { name: 'Air Conditioner', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1705461829675.jpg&w=1920&q=75' },
    { name: 'Fans', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1706617467639.jpg&w=1920&q=75' },
    { name: 'Microwave Oven', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1706687445408.png&w=1920&q=75' },
    { name: 'Home Appliances', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1706695966091.jpg&w=1920&q=75' },
    { name: 'Solar', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1727335798329.avif&w=1920&q=75' },
    { name: 'Washing Machine', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1706790215906.webp&w=1920&q=75' },
    { name: 'Bikes', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1705461060297.webp&w=1920&q=75' },
    { name: 'Mattress', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1705531594903.webp&w=1920&q=75' },
    { name: 'Batteries', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1706695934339.webp&w=1920&q=75' },
    { name: 'Tyres', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1706695902711.webp&w=1920&q=75' },
    { name: 'Refrigerator', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2FcategoryImages%2FcategoryImage_1704576033932.webp&w=1920&q=75' },
    { name: 'Geyser', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FcategoryImage_1706599446310.jpg&w=1920&q=75' },
    { name: 'Kitchen Appliance', image: 'https://www.qistbazaar.pk/_next/image?url=https%3A%2F%2Fbackend.qistbazaar.pk%2Fpublic%2FcategoryImages%2FsubCategoryImage_1706696029321.jpg&w=1920&q=75' },
];

export const TopCategories = () => {
    return (
        <section className="w-full max-w-[1400px] mx-auto py-8 px-4 md:px-8">
            <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-800">Top Categories Of The Month</h2>
            <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9">
                    {categories.map((category, index) => {
                        const Image = category.image;
                        return (
                            <div
                                key={index}
                                className={`
                                    flex flex-col items-center justify-center p-6 
                                    hover:bg-gray-300 transition-colors cursor-pointer group
                                    border-b border-r border-gray-100
                                    ${(index + 1) % 9 === 0 ? 'xl:border-r-0' : ''} 
                                    ${index >= categories.length - (categories.length % 9 || 9) ? 'border-b-0' : ''}
                                `}
                            >
                                <div className="mb-4">
                                    <img src={Image} alt={category.name} className="w-10 h-10 text-gray-700 group-hover:text-primary transition-colors" />
                                </div>
                                <span className="text-sm font-medium text-gray-700 text-center">{category.name}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
