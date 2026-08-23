"use client";

import Link from "next/link";
import { BrainCircuit, LayoutDashboard, User, Activity, Lightbulb, TrendingUp, Users, Settings, Award, AlertTriangle, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function FacultyDashboard() {
  const navItems = [
    { name: "Student Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Faculty View", href: "/faculty", icon: Users },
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
              <h1 className="text-3xl font-bold tracking-tight">Faculty Intelligence</h1>
              <p className="text-gray-500">CS-302 Class Overview (120 Students)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-success/20 bg-success/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Low Risk</p>
                    <p className="text-3xl font-bold text-success">74</p>
                  </div>
                  <ShieldCheck className="w-8 h-8 text-success opacity-50" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-warning/20 bg-warning/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Medium Risk</p>
                    <p className="text-3xl font-bold text-warning">34</p>
                  </div>
                  <Activity className="w-8 h-8 text-warning opacity-50" />
                </div>
              </CardContent>
            </Card>
            <Card className="border-critical/20 bg-critical/5">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">High Risk</p>
                    <p className="text-3xl font-bold text-critical">12</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-critical opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Students Requiring Attention</CardTitle>
              <CardDescription>Predicted to fail or drop in performance.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "John Doe", id: "CS-042", risk: "High", issue: "Attendance dropped to 60%" },
                  { name: "Sarah Smith", id: "CS-089", risk: "High", issue: "Failed last 2 assignments" },
                  { name: "Alex Demo", id: "CS-101", risk: "Moderate", issue: "Mathematics score declining" },
                ].map(student => (
                  <div key={student.id} className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-800 rounded-lg">
                    <div>
                      <h4 className="font-medium">{student.name} <span className="text-xs text-gray-500 ml-2">{student.id}</span></h4>
                      <p className="text-sm text-gray-500">{student.issue}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${student.risk === 'High' ? 'bg-critical/10 text-critical' : 'bg-warning/10 text-warning'}`}>
                        {student.risk} Risk
                      </span>
                      <Button variant="outline" size="sm">View Twin</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
