"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from "recharts";
import { AlertTriangle, TrendingUp, TrendingDown, Info, ShieldAlert, CheckCircle2, User, Activity, BrainCircuit } from "lucide-react";

export function DigitalTwin() {
  return (
    <Card className="h-full flex flex-col justify-center items-center text-center p-6 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl" />
      
      <div className="w-24 h-24 mb-4 rounded-full bg-gradient-to-tr from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
        <User className="w-10 h-10 text-white" />
      </div>
      
      <h3 className="font-semibold text-lg">Academic Health Score</h3>
      <div className="text-5xl font-bold mt-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-brand-400">
        78<span className="text-2xl text-gray-400">/100</span>
      </div>
      
      <div className="w-full mt-6 grid grid-cols-2 gap-2 text-sm text-left">
        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">Performance <span className="float-right font-medium">82%</span></div>
        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">Consistency <span className="float-right font-medium text-warning">64%</span></div>
        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">Attendance <span className="float-right font-medium">90%</span></div>
        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded">Readiness <span className="float-right font-medium text-critical">55%</span></div>
      </div>
    </Card>
  );
}

const perfData = [
  { name: 'Sem 1', score: 81 },
  { name: 'Sem 2', score: 85 },
  { name: 'Sem 3', score: 79 },
  { name: 'Midterm', score: 72 },
  { name: 'Predicted', score: 76.8, isPredicted: true },
];

export function PerformancePrediction() {
  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle>Performance Prediction</CardTitle>
          <CardDescription>Based on current trend and academic behavior</CardDescription>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-3xl font-bold">76.8%</span>
          <span className="text-sm text-warning flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> Moderate Risk</span>
        </div>
      </CardHeader>
      <CardContent className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={perfData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.2} />
            <XAxis dataKey="name" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
            <YAxis tick={{fontSize: 12}} axisLine={false} tickLine={false} />
            <Tooltip />
            <Area type="monotone" dataKey="score" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function WhatIfSimulator() {
  const [study, setStudy] = useState(1);
  const [attendance, setAttendance] = useState(72);
  const [assignments, setAssignments] = useState(60);
  
  const baseScore = 64;
  const improvement = (study - 1) * 3 + (attendance - 72) * 0.2 + (assignments - 60) * 0.15;
  const newScore = Math.min(100, Math.round(baseScore + improvement));
  
  return (
    <Card className="col-span-2 md:col-span-3 lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-500" /> What-If Future Simulator
        </CardTitle>
        <CardDescription>Adjust variables to see potential outcomes</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1 space-y-6 w-full">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Study Hours/Day</span>
              <span className="font-medium">{study} hrs</span>
            </div>
            <input type="range" min="0" max="6" step="0.5" value={study} onChange={(e) => setStudy(Number(e.target.value))} className="w-full accent-brand-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Attendance</span>
              <span className="font-medium">{attendance}%</span>
            </div>
            <input type="range" min="50" max="100" value={attendance} onChange={(e) => setAttendance(Number(e.target.value))} className="w-full accent-brand-500" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Assignment Completion</span>
              <span className="font-medium">{assignments}%</span>
            </div>
            <input type="range" min="0" max="100" value={assignments} onChange={(e) => setAssignments(Number(e.target.value))} className="w-full accent-brand-500" />
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 min-w-[200px]">
          <div className="text-sm text-gray-500 mb-2">Simulated Future</div>
          <div className="text-5xl font-bold mb-2">
            {newScore}%
          </div>
          <div className={`text-sm font-medium flex items-center gap-1 ${improvement > 0 ? 'text-success' : 'text-gray-500'}`}>
            {improvement > 0 ? <TrendingUp className="w-4 h-4"/> : null}
            {improvement > 0 ? `+${Math.round(improvement)}% Potential` : "Current Trajectory"}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function EarlyWarning() {
  return (
    <Card className="border-warning/50 bg-warning/5 dark:bg-warning/10">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-warning">
          <ShieldAlert className="w-5 h-5" /> Early Warning
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-4">
          "Your Networks performance has declined across your last three assessments. Current risk is Medium, projected to High."
        </p>
        <div className="bg-white dark:bg-gray-950 p-3 rounded-lg text-sm border border-gray-100 dark:border-gray-800">
          <span className="font-semibold block mb-1">Recommended Action:</span>
          Spend 40 additional minutes on Networks twice this week and complete the pending assignment.
        </div>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="outline" className="w-full">Add to Recovery Plan</Button>
      </CardFooter>
    </Card>
  );
}

export function ExplainableAI() {
  const factors = [
    { name: "Recent Test Performance", impact: -34, color: "bg-critical" },
    { name: "Attendance", impact: -27, color: "bg-critical" },
    { name: "Assignments", impact: 21, color: "bg-warning" },
    { name: "Study Consistency", impact: 18, color: "bg-success" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Why is my risk increasing?</CardTitle>
        <CardDescription>AI breakdown of contributing factors</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {factors.map((factor) => (
          <div key={factor.name} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>{factor.name}</span>
              <span className="font-semibold">{Math.abs(factor.impact)}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 overflow-hidden flex">
              {factor.impact < 0 ? (
                <>
                  <div className={`${factor.color} h-full`} style={{ width: `${Math.abs(factor.impact)}%` }} />
                  <div className="flex-1" />
                </>
              ) : (
                <>
                  <div className="flex-1" />
                  <div className={`${factor.color} h-full`} style={{ width: `${factor.impact}%` }} />
                </>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function RecoveryPlan() {
  const [tasks, setTasks] = useState([
    { id: 1, day: "Monday", task: "Networks revision - 40 min", done: false },
    { id: 2, day: "Tuesday", task: "Mathematics weak topic - 45 min", done: false },
    { id: 3, day: "Wednesday", task: "DBMS revision - 30 min", done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-xl">7-Day Recovery Plan</CardTitle>
        <CardDescription>AI generated schedule to reduce academic risk</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.map(t => (
          <div key={t.id} onClick={() => toggleTask(t.id)} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${t.done ? 'bg-success/5 border-success/20' : 'bg-gray-50 dark:bg-gray-900 border-gray-100 dark:border-gray-800'}`}>
            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${t.done ? 'bg-success border-success text-white' : 'border-gray-300'}`}>
              {t.done && <CheckCircle2 className="w-3 h-3" />}
            </div>
            <div className="flex-1">
              <div className={`text-sm font-medium ${t.done ? 'line-through text-gray-500' : ''}`}>{t.task}</div>
              <div className="text-xs text-gray-500">{t.day}</div>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">Regenerate Plan</Button>
      </CardFooter>
    </Card>
  );
}

export function GradeBot() {
  return (
    <Card className="flex flex-col h-[400px]">
      <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
        <CardTitle className="flex items-center gap-2 text-lg">
          <BrainCircuit className="w-5 h-5 text-brand-500" /> GradeBot AI
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex flex-col gap-2">
          <div className="bg-brand-50 dark:bg-brand-900/20 p-3 rounded-lg rounded-tl-none w-[85%] text-sm">
            Hi Alex! I noticed your Mathematics score is trending down. How can I help you study today?
          </div>
          <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg rounded-tr-none w-[85%] self-end text-sm">
            I only have 1 hour today. What should I focus on?
          </div>
          <div className="bg-brand-50 dark:bg-brand-900/20 p-3 rounded-lg rounded-tl-none w-[85%] text-sm">
            Spend 40 minutes on Mathematics probability practice and 20 minutes reviewing the DBMS assignment. This has the highest predicted impact (+3%).
          </div>
        </div>
      </CardContent>
      <div className="p-3 border-t border-gray-100 dark:border-gray-800 flex gap-2">
        <input placeholder="Ask GradeBot..." className="flex-1 rounded-md border border-gray-200 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
        <Button>Send</Button>
      </div>
    </Card>
  );
}

