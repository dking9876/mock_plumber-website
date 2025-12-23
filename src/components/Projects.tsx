"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const projects = [
    {
        title: "שיפוץ מקלחת מלא",
        location: "תל אביב",
        image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80",
    },
    {
        title: "תיקון נזילה נסתרת",
        location: "רמת גן",
        image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&q=80",
    },
    {
        title: "התקנת דוד חשמלי",
        location: "גבעתיים",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    },
    {
        title: "פתיחת סתימה בביוב",
        location: "בני ברק",
        image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&q=80",
    },
    {
        title: "שדרוג מערכת צנרת",
        location: "רמת גן",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
    },
    {
        title: "התקנת מקלחת חדשה",
        location: "תל אביב",
        image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        הפרויקטים שלנו
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        עבודות אחרונות
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        צפו בחלק מהפרויקטים האחרונים שביצענו עבור לקוחות מרוצים באזור גוש דן
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative rounded-2xl overflow-hidden shadow-lg"
                        >
                            <div className="aspect-[4/3] relative">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                <div className="flex items-center gap-2 text-white/80">
                                    <MapPin className="w-4 h-4" />
                                    <span>{project.location}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
