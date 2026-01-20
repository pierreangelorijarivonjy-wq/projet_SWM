"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            <div className="absolute inset-0 hero-gradient opacity-50" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
                        Expertise RH depuis 2014
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        Propulsez votre <br />
                        <span className="gradient-text">Croissance en Afrique</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
                        KARIBO Services : Votre partenaire stratégique pour l'externalisation RH,
                        le portage salarial et le développement de talents à Madagascar et sur tout le continent.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-primary/20">
                            Découvrir nos services
                        </button>
                        <button className="px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-semibold transition-all">
                            Nous contacter
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-700" />
        </section>
    );
}
