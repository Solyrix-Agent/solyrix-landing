"use client";

import { motion } from "framer-motion";
import { AudioWaveform, Mail, MessageCircle, MessageSquare, Phone } from "lucide-react";

export default function Omnichannel() {
  return (
    <section className="py-32 md:py-40 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header with generous spacing */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-brand-tan/30 dark:border-brand-blue/30 bg-white/50 dark:bg-white/5 backdrop-blur-sm text-xs font-medium text-brand-navy/70 dark:text-brand-cream/70 mb-8 tracking-wider uppercase"
          >
            Omnichannel Conversational AI
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy dark:text-white mb-8 tracking-tight leading-tight"
          >
            One Agent for Every
            <br />
            Conversation
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base md:text-lg text-brand-navy/60 dark:text-brand-cream/60 max-w-2xl mx-auto leading-relaxed"
          >
            Design, deploy, and manage AI agents across every channel — voice, chat, SMS, and
            more — all from one platform. Solyrix&apos;s conversational AI brings consistency,
            compliance, and real-time intelligence to every customer interaction.
          </motion.p>
        </div>

        {/* Orbital Diagram Container */}
        <div className="relative w-full max-w-2xl mx-auto" style={{ height: "480px" }}>
          {/* Orbital rings container - centered, extends below visible area */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/3">
            {/* Outermost ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-[550px] h-[550px] rounded-full border border-brand-tan/15 dark:border-brand-blue/12 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            
            {/* Second ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-[440px] h-[440px] rounded-full border border-brand-tan/20 dark:border-brand-blue/15 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            
            {/* Third ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="w-[330px] h-[330px] rounded-full border border-brand-tan/25 dark:border-brand-blue/20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            
            {/* Inner ring */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="w-[220px] h-[220px] rounded-full border border-brand-tan/30 dark:border-brand-blue/25 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
          </div>

          {/* Center Voice Hub - properly centered */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring", stiffness: 150 }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.03, 1],
                boxShadow: [
                  "0 20px 50px rgba(82, 113, 255, 0.25)",
                  "0 25px 60px rgba(82, 113, 255, 0.35)",
                  "0 20px 50px rgba(82, 113, 255, 0.25)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-gradient-to-br from-brand-blue via-brand-blue to-brand-navy dark:from-brand-blue dark:via-brand-blue/90 dark:to-brand-navy flex flex-col items-center justify-center gap-2 shadow-2xl"
            >
              <AudioWaveform className="w-10 h-10 md:w-11 md:h-11 text-white" />
              <span className="text-xs md:text-sm font-semibold text-white/90 uppercase tracking-wider">Voice</span>
            </motion.div>
          </motion.div>

          {/* Floating Channel Cards - positioned around the center */}
          
          {/* Chat - Top Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute top-[5%] left-[15%]"
            style={{ animation: "float 4s ease-in-out infinite" }}
          >
            <ChannelCard name="CHAT" icon={MessageSquare} />
          </motion.div>
          
          {/* SMS - Top Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute top-[5%] right-[15%]"
            style={{ animation: "float 4.5s ease-in-out infinite 0.5s" }}
          >
            <ChannelCard name="SMS" icon={MessageCircle} />
          </motion.div>
          
          {/* Email - Bottom Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="absolute bottom-[15%] left-[8%]"
            style={{ animation: "float 5s ease-in-out infinite 1s" }}
          >
            <ChannelCard name="EMAIL" icon={Mail} />
          </motion.div>
          
          {/* WhatsApp - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="absolute bottom-[15%] right-[8%]"
            style={{ animation: "float 4.2s ease-in-out infinite 1.5s" }}
          >
            <ChannelCard name="WHATSAPP" icon={Phone} />
          </motion.div>

          {/* Bottom fade gradient */}
          <div className="absolute -bottom-4 left-0 right-0 h-40 bg-gradient-to-t from-brand-cream dark:from-[#0A0A0F] via-brand-cream/80 dark:via-[#0A0A0F]/80 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* CSS for floating animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}

function ChannelCard({
  name,
  icon: Icon,
}: {
  name: string;
  icon: React.ElementType;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -4 }}
      transition={{ duration: 0.2 }}
      className="cursor-default"
    >
      <div className="flex flex-col items-center gap-3 p-5 md:p-6 rounded-2xl bg-gradient-to-br from-white via-white to-brand-cream/50 dark:from-[#1A1A25] dark:via-[#12121A] dark:to-[#0A0A0F] border border-brand-tan/15 dark:border-brand-blue/15 shadow-lg hover:shadow-xl dark:shadow-brand-blue/5 dark:hover:shadow-brand-blue/10 transition-all duration-300 backdrop-blur-sm">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-brand-tan/10 to-brand-tan/5 dark:from-brand-blue/15 dark:to-brand-blue/5 flex items-center justify-center">
          <Icon className="w-6 h-6 md:w-7 md:h-7 text-brand-navy/70 dark:text-brand-blue" />
        </div>
        <span className="text-xs md:text-sm font-medium text-brand-navy/60 dark:text-brand-cream/60 uppercase tracking-wider">
          {name}
        </span>
      </div>
    </motion.div>
  );
}
