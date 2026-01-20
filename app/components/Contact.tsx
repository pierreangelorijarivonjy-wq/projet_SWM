"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { companyInfo } from "../data";

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Contactez-nous</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Prêt à transformer votre gestion RH ? Notre équipe est à votre écoute.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="glass p-8 rounded-3xl space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                                    <MapPin className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Adresse</h4>
                                    <p className="text-gray-400 text-sm">{companyInfo.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Mail className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Email</h4>
                                    <p className="text-gray-400 text-sm">contact@karibo-services.mg</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Phone className="text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-1">Téléphone</h4>
                                    <p className="text-gray-400 text-sm">+261 34 00 000 00</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="glass h-64 rounded-3xl overflow-hidden relative">
                            <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                                <span className="text-gray-500 italic">Carte interactive (Antananarivo)</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 rounded-3xl"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Nom complet</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-400">Email</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Sujet</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Demande de devis" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-400">Message</label>
                                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Votre message..." />
                            </div>
                            <button className="w-full py-4 bg-primary hover:bg-primary/90 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]">
                                Envoyer le message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
