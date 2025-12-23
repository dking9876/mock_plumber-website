"use client";

import { motion } from "framer-motion";
import { Clock, Zap, DollarSign, Award } from "lucide-react";

const reasons = [
    {
        icon: Clock,
        title: "זמינות 24/7",
        description: "תמיד זמינים בכל שעה",
    },
    {
        icon: Zap,
        title: "מגיעים מהר",
        description: "תגובה תוך 60 דקות",
    },
    {
        icon: DollarSign,
        title: "מחירים שקופים",
        description: "ללא הפתעות, מחיר מוסכם",
    },
    {
        icon: Award,
        title: "ניסיון",
        description: "15 שנות ניסיון, רישיון מוסמך",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="py-20 bg-gradient-to-br from-primary/5 via-primary/10 to-accent/5">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        למה לבחור בנו
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        היתרונות שלנו
                    </h2>
                </motion.div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={reason.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center mx-auto mb-4">
                                <reason.icon className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-dark mb-2">
                                {reason.title}
                            </h3>
                            <p className="text-gray-600">{reason.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
