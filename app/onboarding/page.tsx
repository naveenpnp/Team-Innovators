"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { BrainCircuit, ChevronRight, ChevronLeft } from "lucide-react";

const steps = [
  {
    id: "academic",
    title: "Academic Information",
    description: "Tell us about your current academic standing.",
    fields: [
      { label: "Current Semester", type: "number", placeholder: "e.g., 5" },
      { label: "Department", type: "text", placeholder: "e.g., Computer Science" },
      { label: "Current CGPA", type: "number", step: "0.01", placeholder: "e.g., 8.5" }
    ]
  },
  {
    id: "behavior",
    title: "Academic Behavior",
    description: "How do you usually study and participate?",
    fields: [
      { label: "Attendance (%)", type: "number", placeholder: "e.g., 85" },
      { label: "Study Hours per Day", type: "number", placeholder: "e.g., 2" },
      { label: "Assignment Completion (%)", type: "number", placeholder: "e.g., 90" }
    ]
  },
  {
    id: "preferences",
    title: "Learning Preferences",
    description: "Personalize your AI Coach.",
    fields: [
      { label: "Preferred Study Time", type: "select", options: ["Morning", "Afternoon", "Evening", "Night"] },
      { label: "Most Difficult Subject", type: "text", placeholder: "e.g., Mathematics" }
    ]
  }
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <BrainCircuit className="w-6 h-6 text-brand-500" />
        <span className="font-bold tracking-tight">GRADEVERSE AI</span>
      </div>

      <div className="w-full max-w-lg">
        {/* Progress Bar */}
        <div className="mb-8 flex gap-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                i <= currentStep ? "bg-brand-500" : "bg-gray-200 dark:bg-gray-800"
              }`} 
            />
          ))}
        </div>

        <Card className="w-full relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CardHeader>
                <CardTitle className="text-2xl">{steps[currentStep].title}</CardTitle>
                <CardDescription>{steps[currentStep].description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {steps[currentStep].fields.map((field, i) => (
                  <div key={i} className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {field.label}
                    </label>
                    {field.type === "select" ? (
                      <select className="flex h-10 w-full rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-800">
                        {(field as any).options?.map((opt: string) => <option key={opt}>{opt}</option>)}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        step={field.step}
                        placeholder={field.placeholder}
                        className="flex h-10 w-full rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-800"
                      />
                    )}
                  </div>
                ))}
              </CardContent>
            </motion.div>
          </AnimatePresence>

          <CardFooter className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-6 mt-6">
            <Button 
              variant="ghost" 
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={currentStep === 0 ? "invisible" : ""}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            <Button onClick={handleNext} className={currentStep === steps.length - 1 ? "bg-brand-600 w-full ml-4" : ""}>
              {currentStep === steps.length - 1 ? (
                <>Build My Academic Twin <BrainCircuit className="w-4 h-4 ml-2" /></>
              ) : (
                <>Next <ChevronRight className="w-4 h-4 ml-2" /></>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
