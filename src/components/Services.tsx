'use client';

import { Layers, Users, Smartphone, Globe, CheckCircle2, ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { resumeData } from '@/data/resumeData';

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers':
        return <Layers className="w-6 h-6 text-indigo-400" />;
      case 'Users':
        return <Users className="w-6 h-6 text-cyan-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-amber-400" />;
      case 'Globe':
      default:
        return <Globe className="w-6 h-6 text-emerald-400" />;
    }
  };

  const whatsappNumber = '916307220490';

  return (
    <section id="services" className="py-16 sm:py-24 relative bg-[#070b14] border-t border-slate-900">
      
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Core Engineering & Solutions
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-100 tracking-tight">
            Enterprise ERP, CRM & Mobile Apps
          </h2>
          <p className="text-slate-300 text-sm sm:text-base lg:text-lg">
            Specialized engineering capabilities across custom ERP systems, high-conversion CRMs, cross-platform React Native mobile applications, and scalable web platforms.
          </p>
        </div>

        {/* 4 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {resumeData.services.map((service) => {
            const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi Surendra, I want to discuss a project regarding ${service.title}.`)}`;

            return (
              <div
                key={service.id}
                className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group relative overflow-hidden shadow-2xl"
              >
                {/* Accent ambient corner glow */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

                <div className="space-y-5 relative z-10">
                  {/* Top Header */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 font-semibold">
                      Enterprise Grade
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-indigo-400 mt-1">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2.5 pt-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800/80 text-[11px] text-slate-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action CTA */}
                <div className="pt-4 border-t border-slate-800/80 relative z-10">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-5 py-3 rounded-2xl bg-slate-900 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500 text-slate-200 hover:text-slate-950 font-bold text-xs sm:text-sm transition-all duration-300 border border-slate-800 hover:border-cyan-400 shadow-md group/btn"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      <span>Discuss {service.title} Requirements</span>
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
