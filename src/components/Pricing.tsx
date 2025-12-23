"use client";

import { motion } from "framer-motion";
import { Info } from "lucide-react";

const prices = [
    { service: "טיפול בנזילת ברז", price: "₪200-350" },
    { service: "פתיחת סתימה", price: "₪250-400" },
    { service: "התקנת אסלה", price: "₪350-500" },
    { service: "תיקון דוד", price: "₪400-800" },
    { service: "החלפת צנרת (מ\"ר)", price: "₪150-250" },
    { service: "שיפוץ מלא", price: "מ-₪3,000" },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        מחירון
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        מחירים שקופים
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        מחירי שירות משוערים. המחיר הסופי נקבע לאחר בדיקה בשטח
                    </p>
                </motion.div>

                {/* Pricing Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto bg-gray-50 rounded-2xl overflow-hidden shadow-lg"
                >
                    <div className="grid grid-cols-2 gap-px bg-gray-200">
                        <div className="bg-primary text-white p-4 font-bold">שירות</div>
                        <div className="bg-primary text-white p-4 font-bold text-center">מחיר</div>

                        {prices.map((item, index) => (
                            <>
                                <div
                                    key={`service-${index}`}
                                    className={`p-4 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                                >
                                    {item.service}
                                </div>
                                <div
                                    key={`price-${index}`}
                                    className={`p-4 text-center font-semibold text-primary ${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                        }`}
                                >
                                    {item.price}
                                </div>
                            </>
                        ))}
                    </div>

                    {/* Note */}
                    <div className="bg-emergency/10 p-4 flex items-start gap-3">
                        <Info className="w-5 h-5 text-emergency flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700">
                            <span className="font-bold text-emergency">שירות חירום (לילה/סופ&quot;ש): +30%</span>
                            <br />
                            המחירים כוללים חומרים בסיסיים. חומרים מיוחדים בתשלום נפרד.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
