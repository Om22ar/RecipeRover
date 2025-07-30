import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Star, Edit } from "lucide-react";

export function Profile() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    bio: user?.bio || "",
    username: user?.username || "",
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading text="جاري تحميل الملف الشخصي..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <h2 className="text-2xl font-bold mb-4">تسجيل الدخول مطلوب</h2>
            <p className="text-gray-600 mb-4">يجب تسجيل الدخول لعرض الملف الشخصي</p>
            <Button>تسجيل الدخول</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "تم التحديث بنجاح",
          description: "تم حفظ بياناتك الشخصية",
        });
        setIsEditing(false);
      } else {
        throw new Error('فشل في تحديث البيانات');
      }
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في حفظ البيانات",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">الملف الشخصي</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>المعلومات الشخصية</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit className="h-4 w-4 ml-2" />
                    {isEditing ? "إلغاء" : "تعديل"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-reverse space-x-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.profileImage || undefined} />
                    <AvatarFallback className="text-2xl">
                      {user.displayName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-2xl font-bold">{user.displayName}</h3>
                    <p className="text-gray-600">@{user.username}</p>
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 text-amber-400 fill-current ml-1" />
                      <span className="font-medium">{Number(user.rating).toFixed(1)}</span>
                      <span className="text-gray-600 mr-2">({user.totalOrders} طلب)</span>
                    </div>
                  </div>
                </div>

                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="displayName">الاسم الكامل</Label>
                      <Input
                        id="displayName"
                        value={formData.displayName}
                        onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
                        dir="rtl"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="username">اسم المستخدم</Label>
                      <Input
                        id="username"
                        value={formData.username}
                        onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                        dir="rtl"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="bio">النبذة الشخصية</Label>
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="اكتب نبذة عن نفسك وخبراتك..."
                        className="h-32"
                        dir="rtl"
                      />
                    </div>
                    
                    <div className="flex space-x-reverse space-x-4">
                      <Button onClick={handleSave}>
                        حفظ التغييرات
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditing(false)}>
                        إلغاء
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-semibold mb-2">النبذة الشخصية</h4>
                    <p className="text-gray-700">
                      {user.bio || "لم يتم إضافة نبذة شخصية بعد"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>الإحصائيات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{user.totalOrders}</div>
                  <div className="text-sm text-gray-600">إجمالي الطلبات</div>
                </div>
                
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{Number(user.rating).toFixed(1)}</div>
                  <div className="text-sm text-gray-600">التقييم</div>
                </div>
                
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">عضو منذ</div>
                  <div className="text-sm text-gray-600">
                    {new Date(user.createdAt || '').toLocaleDateString('ar-SA')}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
