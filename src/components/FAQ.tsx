"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
    {
        question: "כמה זמן לוקח להגיע?",
        answer: "אנו מגיעים תוך 60 דקות באזור גוש דן. במקרי חירום, נעשה מאמץ להגיע מהר יותר.",
    },
    {
        question: "זמינים בסופ\"ש?",
        answer: "כן, אנחנו זמינים 24/7 כולל סופי שבוע וחגים. עבור שירות מחוץ לשעות העבודה הרגילות יש תוספת של 30%.",
    },
    {
        question: "אזורי שירות?",
        answer: "אנו מספקים שירות בכל גוש דן - תל אביב, רמת גן, גבעתיים, בני ברק, חולון, בת ים ואזורים נוספים.",
    },
    {
        question: "יש אחריות על העבודה?",
        answer: "כן, אנו נותנים אחריות של 3-12 חודשים לפי סוג העבודה. פרטי האחריות ניתנים בכתב בסיום כל עבודה.",
    },
    {
        question: "המחירים כוללים חומרים?",
        answer: "חומרים בסיסיים כלולים במחיר. חומרים מיוחדים או פריטים ייחודיים מתומחרים בנפרד לפי הצורך.",
    },
    {
        question: "איך יודע שהמחיר הוגן?",
        answer: "אנו מספקים הערכת מחיר לפני תחילת העבודה. אם מתגלות בעיות נוספות, נעדכן אתכם לפני המשך העבודה.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                        שאלות נפוצות
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-dark mt-2 mb-4">
                        יש לכם שאלות?
                    </h2>
                </motion.div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white rounded-xl shadow-md overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-5 text-right hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <HelpCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                    <span className="font-semibold text-slate-dark">{faq.question}</span>
                                </div>
                                <ChevronDown
                                    className={`w-5 h-5 text-gray-400 transition-transform ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-5 pb-5 pr-12 text-gray-600">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
