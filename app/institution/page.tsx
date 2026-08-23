"use client";

import Link from "next/link";
import { BrainCircuit, LayoutDashboard, Users, Building, AlertTriangle, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function InstitutionDashboard() {
  const navItems = [
    { name: "Student Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Faculty View", href: "/faculty", icon: Users },
    { name: "Institution View", href: "/institution", icon: Building },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-gray-200 dark:border-gray-800 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-brand-500" />
          <span className="font-bold tracking-tight">GRADEVERSE</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <item.icon className="w-4 h-4 text-gray-500" />
              {item.name}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Institutional Intelligence</h1>
              <p className="text-gray-500">University-wide AI Academic Analytics</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingDown className="text-brand-500"/> Department Performance Alert</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-critical mb-2">37%</div>
                <p className="text-sm text-gray-500">Of students show increasing risk in Mathematics this semester.</p>
                <div className="mt-4 bg-brand-50 dark:bg-brand-900/20 p-4 rounded-lg text-sm border border-brand-100 dark:border-brand-800">
                  <span className="font-semibold block mb-1">AI Recommendation:</span>
                  Consider additional revision sessions or targeted academic support for second-year Mathematics modules.
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance vs Prediction Correlation</CardTitle>
                <CardDescription>University wide insight</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="p-4 border border-gray-100 dark:border-gray-800 rounded-lg">
                  <p className="font-medium text-sm">"Students with declining attendance over 3 weeks show a 42% higher probability of a grade drop."</p>
                  <Button variant="outline" size="sm" className="mt-4">Deploy automated early-warning emails</Button>
                 </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
