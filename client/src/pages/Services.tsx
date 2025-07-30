import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceModal } from "@/components/ServiceModal";
import { Loading } from "@/components/ui/loading";
import { Service, Category, User } from "@shared/schema";
import { Search, Filter } from "lucide-react";

export function Services() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedService, setSelectedService] = useState<(Service & { provider?: User }) | null>(null);
  const [showService, setShowService] = useState(false);

  const { data: services, isLoading: servicesLoading } = useQuery<(Service & { provider?: User })[]>({
    queryKey: ["/api/services", { search: searchQuery, category: selectedCategory }],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const handleServiceClick = (service: Service & { provider?: User }) => {
    setSelectedService(service);
    setShowService(true);
  };

  const filteredServices = services?.filter(service => {
    const matchesSearch = !searchQuery || 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || service.categoryId === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">تصفح الخدمات</h1>
          
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Input
                type="text"
                placeholder="ابحث عن الخدمات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
                dir="rtl"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="اختر الفئة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">جميع الفئات</SelectItem>
                {categories?.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline">
              <Filter className="h-4 w-4 ml-2" />
              تصفية متقدمة
            </Button>
          </div>
        </div>

        {/* Results */}
        {servicesLoading ? (
          <div className="flex justify-center py-12">
            <Loading text="جاري تحميل الخدمات..." />
          </div>
        ) : filteredServices?.length ? (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                عُثر على {filteredServices.length} خدمة
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onClick={() => handleServiceClick(service)}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">لا توجد خدمات</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || selectedCategory 
                ? "لم نجد خدمات تطابق معايير البحث" 
                : "لا توجد خدمات متاحة حالياً"}
            </p>
            {(searchQuery || selectedCategory) && (
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("");
                }}
                variant="outline"
              >
                إزالة التصفية
              </Button>
            )}
          </div>
        )}
      </div>

      <ServiceModal 
        open={showService} 
        onOpenChange={setShowService} 
        service={selectedService}
      />
    </div>
  );
}
