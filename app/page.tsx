"use client";

import React, { Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Activity, BrainCircuit, LineChart, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-8 h-8 text-brand-500" />
            <span className="font-bold text-xl tracking-tight">GRADEVERSE AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/onboarding">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/dashboard">
              <Button>Try Demo Student</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8 border border-brand-100 dark:border-brand-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Don&apos;t Predict Failure. Prevent It.
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-brand-900 to-gray-900 dark:from-white dark:via-brand-100 dark:to-gray-300">
            Your academic future is <br className="hidden md:block"/> not fixed.
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
            See what happens next — and discover what you can change today. Build your Academic Digital Twin and simulate your way to success.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/onboarding">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14">
                Explore My Future <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14">
                Try Demo Student
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Animated Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 w-full max-w-5xl glass rounded-2xl p-8 border shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent z-0" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            {[
              { icon: Activity, title: "Student Data" },
              { icon: BrainCircuit, title: "AI Analysis" },
              { icon: LineChart, title: "Future Simulation" },
              { icon: ShieldCheck, title: "Improved Outcome" }
            ].map((step, i, arr) => (
              <Fragment key={step.title}>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 shadow flex items-center justify-center text-brand-500">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <span className="font-semibold text-sm md:text-base">{step.title}</span>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight className="hidden md:block w-6 h-6 text-gray-300 dark:text-gray-600 flex-shrink-0" />
                )}
              </Fragment>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
