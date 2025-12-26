import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, CreditCard, CheckCircle, Truck, MapPin, User, ArrowRight, Loader2, Sparkles, Lock, Smartphone, Banknote, Globe, Building2, Map, AlertCircle, Wallet } from "lucide-react";

function Checkout() {
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [mounted, setMounted] = useState(false);

    const [upiApp, setUpiApp] = useState("");
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    // Detailed shipping state
    const [shippingData, setShippingData] = useState({
        firstName: "", lastName: "",
        email: "", toggle: false,
        address: "", country: "", state: "",
        city: "", zip: ""
    });

    // Payment Info State
    const [cardData, setCardData] = useState({ number: "", expiry: "", cvc: "" });
    const [upiId, setUpiId] = useState("");

    const validateField = (name, value) => {
        let error = "";
        switch (name) {
            case "firstName":
            case "lastName":
            case "address":
            case "state":
            case "city":
                if (!value || value.length < 2) error = "Required";
                break;
            case "zip":
                if (!/^\d{4,10}$/.test(value)) error = "Invalid Pincode";
                break;
            case "cardNumber":
                if (!/^\d{16}$/.test(value.replace(/\s/g, ""))) error = "Must be 16 digits";
                break;
            case "cardExpiry":
                if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) error = "Format MM/YY";
                break;
            case "cardCvc":
                if (!/^\d{3,4}$/.test(value)) error = "Invalid CVV";
                break;
            case "upiId":
                if (!value.includes("@")) error = "Invalid UPI ID";
                break;
            default:
                break;
        }
        return error;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setShippingData(prev => ({ ...prev, [name]: value }));

        if (touched[name]) {
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
        }
    };

    const handlePaymentChange = (e) => {
        const { name, value } = e.target;
        if (paymentMethod === 'card') {
            setCardData(prev => ({ ...prev, [name]: value }));
            if (touched[name]) setErrors(prev => ({ ...prev, [name]: validateField(name === 'number' ? 'cardNumber' : (name === 'expiry' ? 'cardExpiry' : 'cardCvc'), value) }));
        } else if (paymentMethod === 'upi') {
            setUpiId(value);
            if (touched.upiId) setErrors(prev => ({ ...prev, upiId: validateField('upiId', value) }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));

        let errorKey = name;
        if (name === 'number') errorKey = 'cardNumber';
        if (name === 'expiry') errorKey = 'cardExpiry';
        if (name === 'cvc') errorKey = 'cardCvc';

        setErrors(prev => ({ ...prev, [errorKey]: validateField(errorKey, value) }));
    };

    useEffect(() => setMounted(true), []);

    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        // Final Validation Check
        const newErrors = {};
        if (step === 1) {
            ['firstName', 'lastName', 'country', 'state', 'city', 'zip', 'address'].forEach(f => {
                const err = validateField(f, shippingData[f]);
                if (err) newErrors[f] = err;
            });
        } else {
            if (paymentMethod === 'card') {
                if (!/^\d{16}$/.test(cardData.number.replace(/\s/g, ""))) newErrors.cardNumber = "Invalid Card";
                if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardData.expiry)) newErrors.cardExpiry = "Invalid Date";
                if (!/^\d{3,4}$/.test(cardData.cvc)) newErrors.cardCvc = "Invalid CVV";
            } else if (paymentMethod === 'upi' && !upiId.includes("@")) {
                newErrors.upiId = "Invalid UPI ID";
            }
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setTouched(prev => Object.keys(newErrors).reduce((acc, k) => ({ ...acc, [k]: true }), prev));
            return;
        }

        if (step === 1) {
            setStep(2);
            window.scrollTo(0, 0);
            return;
        }

        setIsProcessing(true);

        // Create new Order Object
        const user = JSON.parse(localStorage.getItem("user"));
        const newOrder = {
            id: Math.floor(Math.random() * 1000000).toString(),
            date: new Date().toISOString(),
            items: cart,
            total: total,
            status: "Processing",
            // Store email if user exists, otherwise 'guest'
            userEmail: user ? user.email : "guest",
            paymentMethod,
            // Capture actual form values
            shippingAddress: `${shippingData.address}, ${shippingData.city}, ${shippingData.state}, ${shippingData.country} - ${shippingData.zip}`,
            customerName: `${shippingData.firstName} ${shippingData.lastName}`
        };

        // Save to LocalStorage
        const existingOrders = JSON.parse(localStorage.getItem("user_orders") || "[]");
        existingOrders.push(newOrder);
        localStorage.setItem("user_orders", JSON.stringify(existingOrders));

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setStep(3);
            localStorage.removeItem("cartItems");
            window.dispatchEvent(new Event("storage"));
        }, 2500);
    };





    if (step === 3) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 font-outfit p-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                <div className="bg-white rounded-[2rem] shadow-2xl p-12 text-center max-w-lg w-full animate-fade-in-up relative overflow-hidden">
                    {/* Celebration Effect */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 animate-gradient-x"></div>

                    <div className="inline-flex items-center justify-center w-28 h-28 bg-emerald-50 rounded-full mb-8 relative">
                        <div className="absolute inset-0 bg-emerald-100 rounded-full animate-ping opacity-20"></div>
                        <CheckCircle className="w-14 h-14 text-emerald-600 relative z-10" />
                        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-yellow-400 animate-bounce" />
                    </div>

                    <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Order Confirmed!</h2>
                    <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                        We've received your order. Your premium gear is being packed and will be shipped shortly.
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="group w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                        Continue Shopping <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8 font-outfit transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-6xl mx-auto">

                {/* Modern Stepper */}
                <div className="flex items-center justify-center mb-12">
                    {[
                        { id: 1, label: "Shipping", icon: Truck },
                        { id: 2, label: "Payment", icon: CreditCard },
                        { id: 3, label: "Confirm", icon: CheckCircle }
                    ].map((s, idx) => (
                        <div key={s.id} className="flex items-center">
                            <div className={`flex flex-col items-center gap-2 relative z-10 ${step >= s.id ? "text-emerald-700" : "text-gray-400"}`}>
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold border-2 transition-all duration-500 shadow-sm
                                    ${step >= s.id
                                        ? "bg-emerald-600 border-emerald-600 text-white shadow-emerald-500/30 ring-4 ring-emerald-100"
                                        : "bg-white border-gray-200"
                                    }
                                `}>
                                    <s.icon className="w-5 h-5" />
                                </div>
                                <span className={`text-xs font-bold uppercase tracking-wider ${step >= s.id ? "text-emerald-800" : "text-gray-400"}`}>{s.label}</span>
                            </div>
                            {idx < 2 && (
                                <div className={`w-24 h-1 mx-4 rounded-full transition-all duration-700 delay-100 ${step > s.id ? "bg-emerald-500" : "bg-gray-200"}`}></div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Form Section */}
                    <div className="lg:col-span-7 xl:col-span-8 animate-fade-in-up">
                        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 sm:p-10 relative overflow-hidden">

                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-emerald-50 rounded-xl">
                                    {step === 1 ? <MapPin className="w-6 h-6 text-emerald-600" /> : <CreditCard className="w-6 h-6 text-emerald-600" />}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900">
                                        {step === 1 ? "Shipping Details" : "Payment Method"}
                                    </h2>
                                    <p className="text-sm text-gray-500">Secure Checkout - Step {step} of 2</p>
                                </div>
                            </div>

                            <form onSubmit={handlePlaceOrder} className="space-y-6">
                                {step === 1 ? (
                                    <div className="space-y-6 animate-fade-in">
                                        <div className="grid grid-cols-2 gap-5">
                                            <InputField
                                                label="First Name" icon={User} type="text" placeholder="Virat"
                                                name="firstName" value={shippingData.firstName} onChange={handleInputChange} onBlur={handleBlur} error={errors.firstName}
                                            />
                                            <InputField
                                                label="Last Name" icon={User} type="text" placeholder="Kohli"
                                                name="lastName" value={shippingData.lastName} onChange={handleInputChange} onBlur={handleBlur} error={errors.lastName}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <InputField
                                                label="Country" icon={Globe} type="text" placeholder="India"
                                                name="country" value={shippingData.country} onChange={handleInputChange} onBlur={handleBlur} error={errors.country}
                                            />
                                            <InputField
                                                label="State / Province" icon={Map} type="text" placeholder="Maharashtra"
                                                name="state" value={shippingData.state} onChange={handleInputChange} onBlur={handleBlur} error={errors.state}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <InputField
                                                label="City" icon={Building2} type="text" placeholder="Mumbai"
                                                name="city" value={shippingData.city} onChange={handleInputChange} onBlur={handleBlur} error={errors.city}
                                            />

                                            <InputField
                                                label="Postal Code" icon={MapPin} type="text" placeholder="400001"
                                                name="zip" value={shippingData.zip} onChange={handleInputChange} onBlur={handleBlur} error={errors.zip}
                                            />
                                        </div>

                                        <InputField
                                            label="Street Address" icon={MapPin} type="text" placeholder="123 Stadium Road"
                                            name="address" value={shippingData.address} onChange={handleInputChange} onBlur={handleBlur} error={errors.address}
                                        />

                                        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium italic pl-1">
                                            * We ship globally via express partners.
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-8 animate-fade-in">
                                        {/* Payment Method Selector */}
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { id: 'card', label: 'Card', icon: CreditCard },
                                                { id: 'upi', label: 'UPI', icon: Smartphone },
                                                { id: 'cod', label: 'Cash', icon: Banknote },
                                            ].map((m) => (
                                                <button
                                                    key={m.id}
                                                    type="button"
                                                    onClick={() => setPaymentMethod(m.id)}
                                                    className={`
                                                flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-300
                                                ${paymentMethod === m.id
                                                            ? 'border-emerald-500 bg-emerald-50/50 text-emerald-700 shadow-lg shadow-emerald-500/10'
                                                            : 'border-gray-100 bg-white text-gray-400 hover:border-gray-200 hover:bg-gray-50'
                                                        }
                                            `}
                                                >
                                                    <m.icon className={`w-6 h-6 ${paymentMethod === m.id ? 'animate-bounce' : ''}`} />
                                                    <span className="text-xs font-bold uppercase tracking-wider">{m.label}</span>
                                                </button>
                                            ))}
                                        </div>

                                        {paymentMethod === 'card' && (
                                            <div className="space-y-6 animate-fade-in">
                                                <InputField
                                                    label="Card Number" icon={CreditCard} type="text" placeholder="0000 0000 0000 0000" maxLength={19}
                                                    name="number" value={cardData.number} onChange={handlePaymentChange} onBlur={handleBlur} error={errors.cardNumber}
                                                />
                                                <div className="grid grid-cols-2 gap-5">
                                                    <InputField
                                                        label="Expiry Date" icon={CreditCard} type="text" placeholder="MM/YY" maxLength={5}
                                                        name="expiry" value={cardData.expiry} onChange={handlePaymentChange} onBlur={handleBlur} error={errors.cardExpiry}
                                                    />
                                                    <InputField
                                                        label="CVC / CVV" icon={Lock} type="password" placeholder="123" maxLength={4}
                                                        name="cvc" value={cardData.cvc} onChange={handlePaymentChange} onBlur={handleBlur} error={errors.cardCvc}
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        {paymentMethod === 'upi' && (
                                            <div className="space-y-6 animate-fade-in">
                                                <div className="grid grid-cols-3 gap-3">
                                                    {[
                                                        { id: 'gpay', label: 'GPay', color: 'bg-blue-50 text-blue-600 border-blue-200' },
                                                        { id: 'phonepe', label: 'PhonePe', color: 'bg-purple-50 text-purple-600 border-purple-200' },
                                                        { id: 'paytm', label: 'Paytm', color: 'bg-sky-50 text-sky-600 border-sky-200' },
                                                    ].map((app) => (
                                                        <button
                                                            key={app.id}
                                                            type="button"
                                                            onClick={() => { setUpiApp(app.id); setUpiId(app.id === 'gpay' ? '@oksbi' : (app.id === 'paytm' ? '@paytm' : '@ybl')); }}
                                                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${upiApp === app.id ? `${app.color} border-2 shadow-sm` : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'}`}
                                                        >
                                                            <Wallet className="w-5 h-5" />
                                                            <span className="text-[10px] font-bold uppercase">{app.label}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                                <InputField
                                                    label="UPI ID" icon={Smartphone} type="text" placeholder="username@bank"
                                                    name="upiId" value={upiId} onChange={handlePaymentChange} onBlur={handleBlur} error={errors.upiId}
                                                />
                                            </div>
                                        )}

                                        {paymentMethod === 'cod' && (
                                            <div className="space-y-6 animate-fade-in">
                                                <div className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100 text-center">
                                                    <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                                        <Banknote className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-bold text-amber-900">Cash on Delivery</h3>
                                                    <p className="text-sm text-amber-700 mt-1">Pay with cash when your order arrives at your doorstep.</p>
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex items-center gap-2 justify-center text-xs text-gray-400 font-medium">
                                            <ShieldCheck className="w-3 h-3" />
                                            SSL Encrypted Payment
                                        </div>
                                    </div>
                                )}

                                <div className="pt-6 flex items-center justify-between gap-4">
                                    {step === 2 && (
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="px-6 py-4 font-bold text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-all"
                                        >
                                            Back
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={isProcessing}
                                        className={`
                                            flex bg-gray-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 items-center justify-center gap-2
                                            ${step === 1 ? 'ml-auto min-w-[180px]' : 'flex-1'}
                                        `}
                                    >
                                        {isProcessing ? (
                                            <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                                        ) : (
                                            <>{step === 1 ? <>Continue <ArrowRight className="w-5 h-5" /></> : (paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${total.toLocaleString()}`)}</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Order Preview */}
                    <div className="lg:col-span-5 xl:col-span-4 animate-fade-in-up delay-100">
                        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 sticky top-8">
                            <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                                Order Review <span className="text-xs font-normal text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">{cart.length} items</span>
                            </h3>

                            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {cart.map((item, i) => (
                                    <div key={i} className="flex gap-4 items-center group p-2 hover:bg-gray-50 rounded-xl transition-colors">
                                        <div className="w-14 h-14 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden border border-gray-100">
                                            {/* Placeholder for image - in real app use item.image */}
                                            <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-teal-50 group-hover:scale-110 transition-transform duration-500"></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</p>
                                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{item.brand}</p>
                                        </div>
                                        <p className="text-sm font-bold text-emerald-700">₹{item.price.toLocaleString()}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-dashed border-gray-200 pt-6 space-y-3">
                                <div className="flex justify-between text-sm text-gray-500 font-medium">
                                    <span>Subtotal</span>
                                    <span className="text-gray-900">₹{total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-500 font-medium">
                                    <span>Shipping</span>
                                    <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Free</span>
                                </div>
                                <div className="pt-2 flex justify-between items-end">
                                    <span className="font-bold text-gray-900">Total To Pay</span>
                                    <span className="text-3xl font-black text-gray-900 tracking-tight">₹{total.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="mt-8 bg-gray-50 p-4 rounded-xl flex items-start gap-3 border border-gray-100">
                                <Truck className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">Estimated Delivery</p>
                                    <p className="text-sm text-gray-600 mt-0.5">3-5 Business Days • Express Courier</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}





const InputField = ({ label, icon: Icon, error, ...props }) => (
    <div className="space-y-1.5 group">
        <div className="flex justify-between">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider group-focus-within:text-emerald-600 transition-colors">{label}</label>
            {error && <span className="text-xs text-red-500 font-medium flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {error}</span>}
        </div>
        <div className="relative">
            <Icon className={`absolute left-3.5 top-3.5 h-5 w-5 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-emerald-500'}`} />
            <input
                {...props}
                className={`w-full pl-11 pr-4 py-3 bg-gray-50 border rounded-xl focus:bg-white outline-none transition-all duration-300 font-medium text-gray-900 placeholder:text-gray-400
                    ${error ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' : 'border-gray-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10'}
                `}
            />
        </div>
    </div>
);

export default Checkout;