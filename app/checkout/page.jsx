'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
    const { cart, getCartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        notes: ''
    });

    if (cart.length === 0 && step === 1) {
        return <div className="p-8 text-center text-gray-500">Your cart is empty. <Link href="/" className="text-primary underline">Go shopping</Link></div>;
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setStep(2); // Success step
            clearCart();
        }, 2000);
    };

    if (step === 2) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <Card className="w-full max-w-md text-center p-6 border-0 shadow-xl">
                    <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Configuration!</h2>
                    <p className="text-gray-600 mb-6">
                        Thank you for your order. We have received your request and will contact you shortly for verification.
                    </p>
                    <div className="bg-gray-50 rounded-lg p-4 mb-6 text-sm">
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-500">Order Number:</span>
                            <span className="font-mono font-medium text-gray-900">#QIST-{Math.floor(100000 + Math.random() * 900000)}</span>
                        </div>
                    </div>
                    <Link href="/">
                        <Button className="w-full bg-primary hover:bg-primary/90">Return to Home</Button>
                    </Link>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 lg:py-12">
            <div className="container mx-auto px-4 max-w-[1200px]">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Checkout Form */}
                    <div className="lg:col-span-8">
                        <form onSubmit={handlePlaceOrder}>
                            <Card className="mb-6 shadow-sm border-gray-100">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">1</div>
                                        Customer Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">First Name</Label>
                                        <Input id="firstName" name="firstName" required placeholder="Ali" value={formData.firstName} onChange={handleInputChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="lastName">Last Name</Label>
                                        <Input id="lastName" name="lastName" required placeholder="Khan" value={formData.lastName} onChange={handleInputChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <Input id="phone" name="phone" required placeholder="0300-1234567" type="tel" value={formData.phone} onChange={handleInputChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email (Optional)</Label>
                                        <Input id="email" name="email" type="email" placeholder="ali@example.com" value={formData.email} onChange={handleInputChange} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="mb-6 shadow-sm border-gray-100">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">2</div>
                                        Delivery Details
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="address">Full Address</Label>
                                        <Input id="address" name="address" required placeholder="House #, Street #, Area" value={formData.address} onChange={handleInputChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" name="city" required placeholder="Karachi" value={formData.city} onChange={handleInputChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="city">Additional Notes</Label>
                                        <Input id="notes" name="notes" placeholder="Near famous landmark..." value={formData.notes} onChange={handleInputChange} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="mb-6 shadow-sm border-gray-100">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">3</div>
                                        Payment Method
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <RadioGroup defaultValue="cod" className="grid grid-cols-1 gap-4">
                                        <div className="flex items-center space-x-2 border p-4 rounded-lg bg-green-50 border-green-200">
                                            <RadioGroupItem value="cod" id="cod" className="text-green-600" />
                                            <Label htmlFor="cod" className="flex-1 cursor-pointer font-bold text-gray-800">Bank Transfer / Cash Deposit</Label>
                                            <ShieldCheck className="text-green-600 h-5 w-5" />
                                        </div>
                                        <div className="flex items-center space-x-2 border p-4 rounded-lg opacity-60">
                                            <RadioGroupItem value="card" id="card" disabled />
                                            <Label htmlFor="card" className="flex-1">Credit / Debit Card (Coming Soon)</Label>
                                        </div>
                                    </RadioGroup>
                                    <div className="mt-4 p-4 bg-blue-50 text-blue-800 text-sm rounded-md border border-blue-100">
                                        <p className="font-semibold mb-1">Payment Instructions:</p>
                                        <p>You will receive our bank details via SMS/Email after placing the order. Your order will be processed once the advance payment is verified.</p>
                                    </div>
                                </CardContent>
                            </Card>

                            <Button type="submit" disabled={loading} className="w-full py-8 text-lg font-bold bg-[#1D34A5] hover:bg-[#152782] shadow-lg hover:shadow-xl transition-all">
                                {loading ? 'Processing...' : `Place Order (Rs. ${getCartTotal().toLocaleString()})`}
                            </Button>
                        </form>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-4 hidden lg:block">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Your Items</h2>
                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {cart.map((item, i) => (
                                    <div key={i} className="flex gap-4 mb-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-md shrink-0 p-1 flex items-center justify-center">
                                            <img src={item.image} alt={item.title} className="max-w-full max-h-full object-contain" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-800 line-clamp-2">{item.title}</h4>
                                            <div className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</div>
                                            <div className="text-sm font-bold text-primary mt-1">Rs. {(item.advance * item.quantity).toLocaleString()}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-4 mt-6 space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>Rs. {getCartTotal().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery</span>
                                    <span className="text-green-600 font-bold">Free</span>
                                </div>
                                <div className="flex justify-between text-base font-bold text-gray-900 border-t pt-3 mt-2">
                                    <span>Total</span>
                                    <span className="text-primary">Rs. {getCartTotal().toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-2 text-gray-500 text-sm">
                            <Truck size={16} />
                            <span>Free Delivery across Pakistan</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
