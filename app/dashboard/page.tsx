"use client";

import { DigitalTwin, PerformancePrediction, WhatIfSimulator, EarlyWarning, ExplainableAI, RecoveryPlan, GradeBot } from "@/components/dashboard/Widgets";
import { BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Alex.</h1>
          <p className="text-gray-500">Here is your academic digital twin overview.</p>
        </div>
        <div className="bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 px-4 py-2 rounded-full text-sm font-medium border border-brand-100 dark:border-brand-800 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4" /> AI Synced
        </div>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={item} className="md:col-span-1">
            <DigitalTwin />
          </motion.div>
          <motion.div variants={item} className="md:col-span-2">
            <PerformancePrediction />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div variants={item} className="lg:col-span-2">
            <WhatIfSimulator />
          </motion.div>
          <motion.div variants={item} className="lg:col-span-1">
            <EarlyWarning />
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div variants={item} className="lg:col-span-1">
            <ExplainableAI />
          </motion.div>
          <motion.div variants={item} className="lg:col-span-1">
            <RecoveryPlan />
          </motion.div>
          <motion.div variants={item} className="lg:col-span-1">
            <GradeBot />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
