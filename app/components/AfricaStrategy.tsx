"use client";

import { motion } from "framer-motion";
import { companyInfo } from "../data";
import { Globe2, Users, TrendingUp, Zap } from "lucide-react";

export default function AfricaStrategy() {
  return (
    <section id="africa" className="py-24 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Vision Afrique</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Pourquoi KARIBO Services mise sur le continent africain pour ses futurs projets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {companyInfo.africaStrategy.reasons.map((reason, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 glass rounded-2xl"
              >
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <p className="text-gray-300 font-medium">{reason}</p>
              </motion.div>
            ))}
          </div>

          <div className="relative">
            <div className="glass p-8 rounded-3xl border-primary/30">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Globe2 className="text-primary" />
                Marchés Cibles
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {companyInfo.africaStrategy.targetCountries.map((country, index) => (
                  <div 
                    key={index}
                    className="p-3 bg-white/5 rounded-xl text-center border border-white/10 hover:border-primary/50 transition-colors"
                  >
                    {country}
                  </div>
                ))}
              </div>
            </div>
            {/* Background glow */}
            <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
