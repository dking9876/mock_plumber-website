"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingButtons() {
    return (
        <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
            {/* WhatsApp Button */}
            <a
                href="https://wa.me/972523456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
                aria-label="WhatsApp"
            >
                <MessageCircle className="w-7 h-7" />
            </a>

            {/* Emergency Phone Button */}
            <a
                href="tel:052-3456789"
                className="w-14 h-14 bg-emergency text-white rounded-full flex items-center justify-center shadow-lg animate-emergency-pulse hover:scale-110 transition-transform"
                aria-label="Emergency Call"
            >
                <Phone className="w-7 h-7" />
            </a>
        </div>
    );
}
