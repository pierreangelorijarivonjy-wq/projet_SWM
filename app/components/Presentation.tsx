"use client";

import { motion } from "framer-motion";
import { companyInfo } from "../data";

export default function Presentation() {
    return (
        <section id="presentation" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">À Propos de <span className="text-primary">KARIBO Services</span></h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            {companyInfo.description} Basée à Antananarivo, Madagascar, notre entreprise
                            incarne l'innovation et l'excellence dans le domaine de l'externalisation.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <span className="text-sm text-gray-500 block mb-1">Gérant</span>
                                <span className="font-semibold">{companyInfo.manager}</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <span className="text-sm text-gray-500 block mb-1">Depuis</span>
                                <span className="font-semibold">{companyInfo.founded}</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <span className="text-sm text-gray-500 block mb-1">N° Statistique</span>
                                <span className="font-semibold">{companyInfo.stats}</span>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <span className="text-sm text-gray-500 block mb-1">NIF</span>
                                <span className="font-semibold">{companyInfo.nif}</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="aspect-square glass rounded-3xl flex items-center justify-center p-12 relative z-10">
                            <div className="text-center">
                                <div className="text-6xl font-bold text-primary mb-2">10+</div>
                                <div className="text-xl text-gray-400 uppercase tracking-widest">Années d'Expérience</div>
                            </div>
                        </div>
                        {/* Abstract background shape */}
                        <div className="absolute -top-10 -right-10 w-full h-full bg-primary/20 rounded-3xl -rotate-6 -z-0" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
