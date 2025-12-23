"use client";

import { motion } from "framer-motion";
import { Phone, CheckCircle, Calendar } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 md:pt-0">
            {/* Background with overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1920&q=80')`,
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary-dark/85 to-accent/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-20 text-center text-white">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6"
                >
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">זמין 24/7 לשירות חירום</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                >
                    בעיית אינסטלציה?
                    <br />
                    <span className="text-yellow-300">אנחנו כאן בשבילך</span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
                >
                    שירות מהיר, מקצועי ואמין. מגיעים תוך 60 דקות באזור גוש דן.
                </motion.p>

                {/* Trust Badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10"
                >
                    {[
                        "רישיון מוסמך",
                        "15+ שנים",
                        "אחריות מלאה",
                        "מחירים הוגנים",
                    ].map((badge) => (
                        <div key={badge} className="flex items-center gap-2 text-sm md:text-base">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span>{badge}</span>
                        </div>
                    ))}
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="tel:052-3456789"
                        className="flex items-center gap-2 bg-emergency text-white px-8 py-4 rounded-full font-bold text-lg animate-emergency-pulse hover:bg-orange-600 transition-colors shadow-xl"
                    >
                        <Phone className="w-5 h-5" />
                        <span>חירום? צור קשר 🚨</span>
                    </a>
                    <a
                        href="#contact"
                        className="flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors"
                    >
                        <Calendar className="w-5 h-5" />
                        <span>קבע פגישה 📅</span>
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-3 bg-white/50 rounded-full mt-2"
                    />
                </div>
            </motion.div>
        </section>
    );
}
