"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, Droplets } from "lucide-react";
import Link from "next/link";

const navItems = [
    { label: "ראשי", href: "#" },
    { label: "שירותים", href: "#services" },
    { label: "פרויקטים", href: "#projects" },
    { label: "מחירון", href: "#pricing" },
    { label: "צור קשר", href: "#contact" },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${isScrolled
                        ? "bg-white/95 backdrop-blur-md shadow-lg"
                        : "bg-white/80 backdrop-blur-sm"
                    }`}
            >
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link href="#" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center">
                                <Droplets className="w-6 h-6 text-white" />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="font-bold text-lg text-slate-dark">מים ושירות</h1>
                                <p className="text-xs text-gray-500">אינסטלציה מהירה</p>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="text-slate-dark hover:text-primary transition-colors font-medium"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Emergency Button */}
                        <a
                            href="tel:052-3456789"
                            className="hidden md:flex items-center gap-2 bg-emergency text-white px-4 py-2 rounded-full font-bold animate-emergency-pulse hover:bg-orange-600 transition-colors"
                        >
                            <Phone className="w-4 h-4" />
                            <span>🚨 חירום? 052-3456789</span>
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-slate-dark"
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-white border-t"
                        >
                            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-slate-dark hover:text-primary transition-colors font-medium py-2"
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Mobile Emergency Bar */}
            <div className="md:hidden fixed top-16 right-0 left-0 z-40 bg-emergency">
                <a
                    href="tel:052-3456789"
                    className="flex items-center justify-center gap-2 text-white py-2 font-bold"
                >
                    <Phone className="w-4 h-4" />
                    <span>🚨 חירום? התקשר עכשיו!</span>
                </a>
            </div>
        </>
    );
}
