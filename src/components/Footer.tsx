import Link from "next/link";
import { Droplets, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
    { label: "ראשי", href: "#" },
    { label: "שירותים", href: "#services" },
    { label: "פרויקטים", href: "#projects" },
    { label: "מחירון", href: "#pricing" },
    { label: "צור קשר", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className="bg-accent text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <Droplets className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">מים ושירות</h3>
                                <p className="text-xs text-white/70">אינסטלציה מהירה</p>
                            </div>
                        </div>
                        <p className="text-white/70 text-sm mb-4">
                            אמינות מ-2010. שירות אינסטלציה מקצועי ומהיר באזור גוש דן.
                        </p>
                        <p className="text-white/50 text-xs">
                            משה כהן - 15 שנות ניסיון | רישיון #12345
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">קישורים מהירים</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-white/70 hover:text-white transition-colors text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-4">יצירת קשר</h4>
                        <div className="space-y-3">
                            <a
                                href="tel:03-6789012"
                                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                            >
                                <Phone className="w-4 h-4" />
                                <span>03-6789012</span>
                            </a>
                            <a
                                href="tel:052-3456789"
                                className="flex items-center gap-2 text-emergency font-bold"
                            >
                                <Phone className="w-4 h-4" />
                                <span>🚨 חירום: 052-3456789</span>
                            </a>
                            <a
                                href="mailto:info@mayim-vesherut.co.il"
                                className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
                            >
                                <Mail className="w-4 h-4" />
                                <span>info@mayim-vesherut.co.il</span>
                            </a>
                            <div className="flex items-center gap-2 text-white/70 text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>גוש דן, ת&quot;א והסביבה</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/50 text-sm">
                    <p>© 2025 מים ושירות | SiteSprint</p>
                </div>
            </div>
        </footer>
    );
}
