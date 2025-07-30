import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Briefcase, 
  DollarSign, 
  CheckCircle, 
  X,
  BarChart3,
  TrendingUp,
  Plus
} from "lucide-react";

interface AdminDashboardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AdminDashboard({ open, onOpenChange }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const stats = [
    {
      title: "إجمالي المستخدمين",
      value: "8,547",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "الخدمات النشطة",
      value: "15,234",
      icon: Briefcase,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "العمولات هذا الشهر",
      value: "$47,890",
      icon: DollarSign,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      title: "الطلبات المكتملة",
      value: "2,847",
      icon: CheckCircle,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  const recentActivities = [
    {
      type: "service",
      message: 'خدمة جديدة: "تصميم شعار احترافي"',
      user: "محمد العلي",
      time: "منذ 5 دقائق",
      icon: Plus,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      type: "payment",
      message: "دفعة جديدة: $150.00",
      user: "من عميل إلى مقدم خدمة",
      time: "منذ 12 دقيقة",
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      type: "user",
      message: "عضو جديد انضم للمنصة",
      user: "فاطمة أحمد - مصممة جرافيك",
      time: "منذ 25 دقيقة",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  const navItems = [
    { id: "dashboard", label: "لوحة القيادة", icon: BarChart3 },
    { id: "users", label: "إدارة المستخدمين", icon: Users },
    { id: "services", label: "إدارة الخدمات", icon: Briefcase },
    { id: "transactions", label: "المعاملات المالية", icon: DollarSign },
    { id: "reports", label: "التقارير والإحصائيات", icon: TrendingUp },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl h-[90vh] p-0" dir="rtl">
        <div className="flex h-full">
          {/* Sidebar */}
          <aside className="w-64 bg-white shadow-lg border-l">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-primary">لوحة الإدارة</h2>
            </div>
            <nav className="p-4">
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                          activeTab === item.id
                            ? "bg-primary text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="ml-3 h-5 w-5" />
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
          
          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <header className="bg-white shadow-sm p-6 border-b">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">لوحة القيادة</h1>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => onOpenChange(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </header>
            
            <div className="p-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                            <p className="text-3xl font-bold text-primary">{stat.value}</p>
                          </div>
                          <div className={`${stat.bgColor} p-3 rounded-full`}>
                            <Icon className={`${stat.color} h-6 w-6`} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              
              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle>الأنشطة الأخيرة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => {
                      const Icon = activity.icon;
                      return (
                        <div key={index} className="flex items-center space-x-reverse space-x-4 p-4 bg-gray-50 rounded-lg">
                          <div className={`${activity.bgColor} p-2 rounded-full`}>
                            <Icon className={`${activity.color} h-4 w-4`} />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{activity.message}</p>
                            <p className="text-sm text-gray-600">{activity.user}</p>
                          </div>
                          <span className="text-sm text-gray-500">{activity.time}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </DialogContent>
    </Dialog>
  );
}
