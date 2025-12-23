"use client";

import { motion } from "framer-motion";
import {
    Droplets,
    AlertCircle,
    Wrench,
    Sun,
    Home,
    Phone,
} from "lucide-react";

const services = [
    {
        icon: Droplets,
        title: "טיפול בנזילות",
        description: "תיקון נזילות בצנרת, ברזים, מיכלים",
        price: "החל מ-₪250",
    },
    {
        icon: AlertCircle,
        title: "פתיחת סתימות",
        description: "פתיחת סתימות בכיורים, שירותים, ביוב",
        price: "החל מ-₪300",
    },
    {
        icon: Wrench,
        title: "התקנת אביזרים",
        description: "התקנת ברזים, כיורים, אסלות",
        price: "החל מ-₪350",
    },
    {
        icon: Sun,
        title: "תיקון דוד שמש",
        description: "תיקון, תחזוקה והחלפת דוד",
        price: "החל מ-₪400",
    },
    {
        icon: Home,
        title: "שיפוץ שירותים",
        description: "שיפוץ מלא כולל ריצוף וצנרת",
        price: "מחיר לפי פרויקט",
    },
    {
        icon: Phone,
        title: "שירות חירום 24/7",
        description: "זמינים בכל שעה לבעיות דחופות",
        price: "תוספת לעלות רגילה",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        השירותים שלנו
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        פתרונות אינסטלציה מקצועיים
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        אנו מציעים מגוון רחב של שירותי אינסטלציה לבית ולעסק, עם אחריות מלאה על כל עבודה
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 group"
                        >
                            <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-primary group-hover:to-primary-dark transition-all">
                                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-dark mb-2">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-primary font-bold">{service.price}</span>
                                <a
                                    href="tel:052-3456789"
                                    className="text-sm text-gray-500 hover:text-primary transition-colors"
                                >
                                    הזמן עכשיו ←
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
