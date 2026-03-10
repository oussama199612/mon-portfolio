import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const services = [
    'Web Design',
    'Front-End Development',
    'Back-End Development',
    'E-Commerce',
    'Mobile App',
    'SEO Optimization',
    'Other',
];

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // placeholder – no real backend
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    return (
        <section id="contact" className="py-24 px-6 relative">
            <div className="max-w-6xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy dark:text-white mb-4">
                        Let's Talk
                    </h2>
                    <div className="w-20 h-1.5 bg-mainColor rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {/* Left: Quote Card */}
                    <div className="bg-navy dark:bg-gray-900 rounded-3xl p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                        {/* Background decorations */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-mainColor/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-mainColor/10 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2"></div>

                        <div className="relative z-10">
                            <div className="text-mainColor text-7xl font-serif leading-none mb-4">"</div>
                            <blockquote className="text-white text-2xl font-medium leading-relaxed mb-6">
                                The only way to do great work is to love what you do.
                            </blockquote>
                            <cite className="text-gray-400 not-italic font-semibold">— Steve Jobs</cite>
                        </div>

                        <div className="relative z-10 mt-16 space-y-4">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 bg-mainColor/20 rounded-xl flex items-center justify-center text-mainColor flex-shrink-0">
                                    <Mail size={18} />
                                </div>
                                <span className="text-sm">contact@monportfolio.com</span>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 bg-mainColor/20 rounded-xl flex items-center justify-center text-mainColor flex-shrink-0">
                                    <Phone size={18} />
                                </div>
                                <span className="text-sm">+213 6XX XXX XXX</span>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-10 h-10 bg-mainColor/20 rounded-xl flex items-center justify-center text-mainColor flex-shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-sm">Algiers, Algeria</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="bg-white dark:bg-navy border border-gray-100 dark:border-gray-800 rounded-3xl p-8 md:p-10 shadow-lg">
                        {sent ? (
                            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                                <div className="w-20 h-20 bg-mainColor/10 rounded-full flex items-center justify-center text-mainColor mb-4">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-bold dark:text-white">Message Sent!</h3>
                                <p className="text-gray-500 dark:text-gray-400">Thank you for reaching out. I'll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="John"
                                            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Doe"
                                            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+213 6XX XXX XXX"
                                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Service Interested In</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition appearance-none cursor-pointer"
                                    >
                                        <option value="" disabled>Select a service...</option>
                                        {services.map((s) => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell me about your project..."
                                        rows={4}
                                        className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-sm dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-mainColor/50 focus:border-mainColor transition resize-none"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-mainColor hover:bg-orange-500 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-[0_10px_30px_rgba(242,140,40,0.4)] hover:-translate-y-0.5"
                                >
                                    Send Message <Send size={16} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
