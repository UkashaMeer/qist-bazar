'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="text-center space-y-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto text-gray-400">
                        <AlertCircle size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>
                    <p className="text-gray-600">Looks like you haven't added anything to your cart yet.</p>
                    <Link href="/">
                        <Button className="mt-4 bg-primary hover:bg-primary/90">Continue Shopping</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
            <div className="container mx-auto px-4 max-w-[1200px]">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Cart Items List */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-100">
                            {cart.map((item) => (
                                <div key={`${item.id}-${item.planId}`} className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center">

                                    {/* Image */}
                                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 rounded-lg flex items-center justify-center p-2 shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 space-y-2">
                                        <h3 className="font-bold text-lg text-gray-900 leading-tight">{item.title}</h3>
                                        <p className="text-sm text-gray-500">Plan: {item.planName} ({item.months} months)</p>
                                        <div className="text-sm text-gray-500">
                                            Monthly: <span className="font-semibold text-gray-700">Rs. {item.monthly.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    {/* Quantity & Price */}
                                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-4 sm:mt-0 gap-4 sm:gap-2">
                                        <div className="flex items-center border border-gray-200 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.planId, item.quantity - 1)}
                                                className="p-2 hover:bg-gray-50 text-gray-600 disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.planId, item.quantity + 1)}
                                                className="p-2 hover:bg-gray-50 text-gray-600"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <div className="text-right">
                                            <div className="font-bold text-lg text-primary">Rs. {(item.advance * item.quantity).toLocaleString()}</div>
                                            <div className="text-xs text-gray-400">Total Advance</div>
                                        </div>
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => removeFromCart(item.id, item.planId)}
                                        className="absolute top-4 right-4 sm:static text-gray-400 hover:text-red-500 transition-colors p-2"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 size={20} />
                                    </button>

                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Order Summary</h2>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal (Advance)</span>
                                    <span className="font-semibold text-gray-900">Rs. {getCartTotal().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Processing Fee</span>
                                    <span className="font-semibold text-gray-900">Rs. 0</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery Charges</span>
                                    <span className="text-green-600 font-semibold">Free</span>
                                </div>

                                <div className="border-t pt-4 flex justify-between items-center text-base">
                                    <span className="font-bold text-gray-900">Total Payable Now</span>
                                    <span className="font-bold text-2xl text-primary">Rs. {getCartTotal().toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link href="/checkout" className="block">
                                    <Button className="w-full py-6 text-base font-bold bg-[#1D34A5] hover:bg-[#152782] shadow-lg hover:shadow-xl transition-all">
                                        Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5" />
                                    </Button>
                                </Link>
                                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                                    <AlertCircle size={14} />
                                    Secure Checkout
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
