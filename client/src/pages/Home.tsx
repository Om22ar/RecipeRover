import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ServiceCard";
import { CategoryCard } from "@/components/CategoryCard";
import { AuthModal } from "@/components/AuthModal";
import { ServiceModal } from "@/components/ServiceModal";
import { useQuery } from "@tanstack/react-query";
import { Service, Category, User } from "@shared/schema";
import { Loading } from "@/components/ui/loading";

export function Home() {
  const [showAuth, setShowAuth] = useState(false);
  const [showService, setShowService] = useState(false);
  const [selectedService, setSelectedService] = useState<(Service & { provider?: User }) | null>(null);

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: featuredServices, isLoading: servicesLoading } = useQuery<(Service & { provider?: User })[]>({
    queryKey: ["/api/services/featured"],
  });

  const paymentMethods = [
    { name: "PayPal", icon: "💳" },
    { name: "Bitcoin", icon: "₿" },
    { name: "Ethereum", icon: "⟠" },
    { name: "Visa/MC", icon: "💳" },
    { name: "USDT", icon: "💎" },
    { name: "Litecoin", icon: "Ł" },
    { name: "تحويل بنكي", icon: "🏦" },
    { name: "محافظ رقمية", icon: "📱" },
  ];

  const handleServiceClick = (service: Service & { provider?: User }) => {
    setSelectedService(service);
    setShowService(true);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Hero Section */}
      <section className="bg-gradient-to-l from-primary to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">اكتشف أفضل الخدمات الرقمية</h2>
              <p className="text-xl mb-8 text-blue-100">
                منصة آمنة وموثوقة لربط مقدمي الخدمات بالعملاء في العالم العربي
              </p>
              <div className="flex flex-wrap gap-4">
                <Button className="bg-white text-primary px-8 py-3 hover:bg-gray-100">
                  استكشف الخدمات
                </Button>
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white px-8 py-3 hover:bg-white hover:text-primary"
                >
                  ابدأ البيع
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">💼</div>
                <p className="text-lg">مساحة عمل احترافية</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">فئات الخدمات</h3>
          
          {categoriesLoading ? (
            <div className="flex justify-center">
              <Loading text="جاري تحميل الفئات..." />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {categories?.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onClick={() => {/* Navigate to category */}}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-3xl font-bold">الخدمات المميزة</h3>
            <Button variant="link" className="text-primary font-semibold hover:text-blue-700">
              عرض الكل
            </Button>
          </div>
          
          {servicesLoading ? (
            <div className="flex justify-center">
              <Loading text="جاري تحميل الخدمات..." />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredServices?.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onClick={() => handleServiceClick(service)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-blue-200">خدمة متاحة</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8,500+</div>
              <div className="text-blue-200">مقدم خدمة</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-blue-200">رضا العملاء</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">دعم فني</div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12">طرق الدفع المدعومة</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {paymentMethods.map((method, index) => (
              <div 
                key={index}
                className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-2">{method.icon}</div>
                <div className="text-sm font-medium">{method.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <AuthModal open={showAuth} onOpenChange={setShowAuth} />
      <ServiceModal 
        open={showService} 
        onOpenChange={setShowService} 
        service={selectedService}
      />
    </div>
  );
}
