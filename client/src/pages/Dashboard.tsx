import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import { useQuery } from "@tanstack/react-query";
import { Service, Order } from "@shared/schema";
import { Plus, Eye, Edit, Trash2 } from "lucide-react";

export function Dashboard() {
  const { user, loading } = useAuth();

  const { data: myServices, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services/my"],
    enabled: !!user,
  });

  const { data: myOrders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders/my"],
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading text="جاري تحميل البيانات..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-2xl font-bold mb-4">تسجيل الدخول مطلوب</h2>
            <p className="text-gray-600 mb-4">يجب تسجيل الدخول للوصول إلى لوحة التحكم</p>
            <Button>تسجيل الدخول</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
          <p className="text-gray-600">مرحباً {user.displayName}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{myServices?.length || 0}</div>
                <div className="text-sm text-gray-600">خدماتي</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{myOrders?.length || 0}</div>
                <div className="text-sm text-gray-600">الطلبات</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">{Number(user.rating).toFixed(1)}</div>
                <div className="text-sm text-gray-600">التقييم</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{user.totalOrders}</div>
                <div className="text-sm text-gray-600">إجمالي الطلبات</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Services */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>خدماتي</CardTitle>
                <Button size="sm">
                  <Plus className="h-4 w-4 ml-2" />
                  إضافة خدمة
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {servicesLoading ? (
                <Loading text="جاري تحميل الخدمات..." />
              ) : myServices?.length ? (
                <div className="space-y-4">
                  {myServices.map((service) => (
                    <div key={service.id} className="flex justify-between items-center p-4 border rounded-lg">
                      <div>
                        <h4 className="font-semibold">{service.title}</h4>
                        <p className="text-sm text-gray-600">${Number(service.priceUsd).toFixed(0)}</p>
                      </div>
                      <div className="flex space-x-reverse space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">لا توجد خدمات بعد</p>
                  <Button>
                    <Plus className="h-4 w-4 ml-2" />
                    إضافة أول خدمة
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* My Orders */}
          <Card>
            <CardHeader>
              <CardTitle>طلباتي</CardTitle>
            </CardHeader>
            <CardContent>
              {ordersLoading ? (
                <Loading text="جاري تحميل الطلبات..." />
              ) : myOrders?.length ? (
                <div className="space-y-4">
                  {myOrders.map((order) => (
                    <div key={order.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-semibold">طلب #{order.id.slice(0, 8)}</h4>
                          <p className="text-sm text-gray-600">${Number(order.amount).toFixed(0)}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status === 'completed' ? 'مكتمل' :
                           order.status === 'in_progress' ? 'قيد التنفيذ' : 'معلق'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600">لا توجد طلبات بعد</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
