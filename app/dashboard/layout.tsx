import Link from "next/link";
import { BrainCircuit, LayoutDashboard, User, Activity, Lightbulb, TrendingUp, Users, Settings, Award } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Digital Twin", href: "/dashboard", icon: User },
    { name: "Performance", href: "/dashboard", icon: Activity },
    { name: "What-If Simulator", href: "/dashboard", icon: TrendingUp },
    { name: "AI Insights", href: "/dashboard", icon: Lightbulb },
    { name: "Achievements", href: "/dashboard", icon: Award },
    { name: "Faculty", href: "/faculty", icon: Users },
    { name: "Institution", href: "/institution", icon: Users },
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
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <Settings className="w-4 h-4 text-gray-500" />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
