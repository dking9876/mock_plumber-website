"use client";

import { motion } from "framer-motion";
import { Phone, AlertTriangle } from "lucide-react";

export default function EmergencyBanner() {
    return (
        <section className="bg-gradient-to-r from-emergency to-orange-500 py-6">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-center gap-4 text-white text-center"
                >
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="w-6 h-6 animate-pulse" />
                        <span className="text-lg md:text-xl font-bold">
                            ⚠️ בעיית חירום? נזילה? סתימה? התקשר עכשיו ונגיע תוך 60 דקות!
                        </span>
                    </div>
                    <a
                        href="tel:052-3456789"
                        className="flex items-center gap-2 bg-white text-emergency px-6 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        <Phone className="w-5 h-5" />
                        <span>052-3456789</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
