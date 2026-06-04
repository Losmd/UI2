'use client';

import { motion } from 'framer-motion';
import { useApiMonitor } from '@/hooks/useApiMonitor';
import { SearchSystem } from '@/components/SearchSystem';
import { Network } from 'lucide-react';

const INITIAL_ENDPOINTS = [
  'https://zuixcb-c1.hf.space',
  'https://uiznx-c2.hf.space',
  'https://szxzc-c3.hf.space',
  'https://opzxv-c4.hf.space',
  'https://olkas-c5.hf.space',
  'https://tyehs-c6.hf.space',
  'https://opamx-c7.hf.space',
  'https://vcsvz-c8.hf.space',
  'https://fghax-c9.hf.space',
  'https://billyxv-c10.hf.space',
  'https://rxczv-c11.hf.space',
  'https://oidxv-c12.hf.space',
  'https://opalsk-c13.hf.space',
  'https://bnzxu-c14.hf.space'
];

export default function Home() {
  const { endpoints } = useApiMonitor(INITIAL_ENDPOINTS);

  return (
    <main className="min-h-screen p-6 md:p-12 md:pt-20 relative bg-zinc-950 overflow-hidden text-zinc-100 font-sans selection:bg-cyan-500/30">
      {/* Modern Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Status Pill Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-max mx-auto bg-zinc-950/80 border border-zinc-800 rounded-full px-4 py-1.5 backdrop-blur-xl shadow-lg flex items-center gap-2 mb-8"
        >
            <div className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${endpoints.some(e => e.status === 'checking') ? 'bg-blue-400' : 'bg-cyan-400 duration-1000'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${endpoints.some(e => e.status === 'checking') ? 'bg-blue-500' : 'bg-cyan-500'}`}></span>
            </div>
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
              {endpoints.filter(e => e.status === 'online').length} / {endpoints.length} Nodes Active
            </span>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-4 mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-100">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Data</span> Intelligence
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto text-base md:text-lg tracking-wide leading-relaxed font-medium">
            Access deep identity data, government records, and contact<br className="hidden md:block"/> mapping to uncover complete profiles globally.
          </p>
        </motion.div>

        {/* Main Search System */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <SearchSystem endpoints={endpoints} />
        </motion.div>

        {/* Deep Data Verification Features */}
        <div className="pt-24 space-y-12 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center space-y-3"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 tracking-tight">Deep Identity Verification</h2>
            <p className="text-zinc-400 text-sm md:text-base font-medium">Tactical tools designed for comprehensive intelligence.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-blue-500/30 transition-colors group relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                 <Network className="w-6 h-6 text-blue-400" />
               </div>
               <h3 className="text-lg font-bold text-zinc-100 mb-3">Aadhar & Govt Records</h3>
               <p className="text-zinc-400 text-sm leading-relaxed">
                 Access verified government databases including Aadhar records for complete identity confirmation.
               </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors group relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center mb-6">
                 <Network className="w-6 h-6 text-cyan-400" />
               </div>
               <h3 className="text-lg font-bold text-zinc-100 mb-3">Contact Mapping</h3>
               <p className="text-zinc-400 text-sm leading-relaxed">
                 Discover alternate phone numbers and deep connections associated with any given identity or entity.
               </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors group relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center mb-6">
                 <Network className="w-6 h-6 text-indigo-400" />
               </div>
               <h3 className="text-lg font-bold text-zinc-100 mb-3">Location Intelligence</h3>
               <p className="text-zinc-400 text-sm leading-relaxed">
                 Trace comprehensive location histories, movements, and precise address details linked to nodes.
               </p>
            </motion.div>
          </div>
        </div>

      </div>
    </main>
  );
}
