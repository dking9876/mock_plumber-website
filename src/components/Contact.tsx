"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Shield, Send } from "lucide-react";
import { useState } from "react";

const problemTypes = [
    "נזילה",
    "סתימה",
    "התקנה",
    "תיקון דוד",
    "שיפוץ",
    "אחר",
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        problem: "",
        address: "",
        notes: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        alert("ההודעה נשלחה בהצלחה! ניצור קשר בהקדם.");
    };

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        צרו קשר
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        דברו איתנו
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        השאירו פרטים ונחזור אליכם בהקדם, או התקשרו ישירות לשירות מיידי
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-gray-50 rounded-2xl p-8"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    שם מלא *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="הכנס את שמך"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    טלפון *
                                </label>
                                <input
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="050-0000000"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    סוג בעיה *
                                </label>
                                <select
                                    required
                                    value={formData.problem}
                                    onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                >
                                    <option value="">בחר סוג בעיה</option>
                                    {problemTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    כתובת
                                </label>
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="עיר, רחוב, מספר בית"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    הערות נוספות
                                </label>
                                <textarea
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                                    placeholder="תאר את הבעיה בקצרה..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
                            >
                                <Send className="w-5 h-5" />
                                <span>שלח פניה</span>
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white">
                            <h3 className="text-2xl font-bold mb-6">פרטי התקשרות</h3>

                            <div className="space-y-4">
                                <a
                                    href="tel:03-6789012"
                                    className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                                >
                                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/70">טלפון</p>
                                        <p className="font-bold text-lg">03-6789012</p>
                                    </div>
                                </a>

                                <a
                                    href="https://wa.me/972523456789"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                                >
                                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/70">וואטסאפ</p>
                                        <p className="font-bold text-lg">052-3456789</p>
                                    </div>
                                </a>

                                <a
                                    href="mailto:info@mayim-vesherut.co.il"
                                    className="flex items-center gap-4 hover:opacity-80 transition-opacity"
                                >
                                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/70">אימייל</p>
                                        <p className="font-bold text-lg">info@mayim-vesherut.co.il</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-gray-50 rounded-xl p-6">
                                <Clock className="w-8 h-8 text-primary mb-3" />
                                <h4 className="font-bold text-slate-dark mb-1">שעות פעילות</h4>
                                <p className="text-gray-600 text-sm">זמינים 24/7</p>
                                <p className="text-gray-600 text-sm">כולל סופ&quot;ש וחגים</p>
                            </div>

                            <div className="bg-gray-50 rounded-xl p-6">
                                <MapPin className="w-8 h-8 text-primary mb-3" />
                                <h4 className="font-bold text-slate-dark mb-1">אזורי שירות</h4>
                                <p className="text-gray-600 text-sm">גוש דן, ת&quot;א</p>
                                <p className="text-gray-600 text-sm">והסביבה</p>
                            </div>

                            <div className="sm:col-span-2 bg-gray-50 rounded-xl p-6 flex items-center gap-4">
                                <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                                <div>
                                    <h4 className="font-bold text-slate-dark">רישיון מוסמך</h4>
                                    <p className="text-gray-600 text-sm">רישיון #12345 | משה כהן - 15 שנות ניסיון</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
