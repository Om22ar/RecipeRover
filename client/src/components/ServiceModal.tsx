import { Service, User } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Check, Shield, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ServiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: (Service & { provider?: User }) | null;
}

export function ServiceModal({ open, onOpenChange, service }: ServiceModalProps) {
  const [selectedPayment, setSelectedPayment] = useState("paypal");
  const { toast } = useToast();

  if (!service) return null;

  const provider = service.provider;
  const paymentMethods = [
    { id: "paypal", name: "PayPal", price: `$${Number(service.priceUsd).toFixed(0)}`, icon: "💳" },
    { id: "bitcoin", name: "Bitcoin", price: `${Number(service.priceBtc || 0).toFixed(4)} BTC`, icon: "₿" },
    { id: "usdt", name: "USDT", price: `${Number(service.priceUsd).toFixed(0)} USDT`, icon: "💎" },
    { id: "bank", name: "تحويل بنكي", price: `${(Number(service.priceUsd) * 3.75).toFixed(0)} SAR`, icon: "🏦" },
  ];

  const handlePayment = () => {
    toast({
      title: "محاكي الدفع",
      description: `تم اختيار ${paymentMethods.find(p => p.id === selectedPayment)?.name} للدفع`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader className="border-b pb-4">
          <DialogTitle className="text-2xl font-bold">{service.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
          <div className="lg:col-span-2">
            <div className="aspect-video bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl mb-6 flex items-center justify-center">
              <div className="text-6xl">🎨</div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-xl font-bold mb-4">وصف الخدمة</h4>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
              
              <div>
                <h4 className="text-xl font-bold mb-4">ما ستحصل عليه</h4>
                <ul className="space-y-2 text-gray-700">
                  {service.features?.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 ml-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-gray-50 rounded-xl p-6 sticky top-6">
              <div className="flex items-center mb-6">
                <Avatar className="h-16 w-16 ml-4">
                  <AvatarImage src={provider?.profileImage || undefined} />
                  <AvatarFallback>{provider?.displayName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="font-bold text-lg">{provider?.displayName || 'مقدم خدمة'}</h5>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-3 w-3 text-amber-400 fill-current ml-1" />
                    <span>{Number(service.rating).toFixed(1)} ({service.reviewCount} تقييم)</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="border rounded-lg p-4 bg-white">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">الباقة الأساسية</span>
                    <span className="text-2xl font-bold text-primary">
                      ${Number(service.priceUsd).toFixed(0)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">{service.description}</div>
                  <div className="flex justify-between text-sm mb-4">
                    <span>مدة التسليم</span>
                    <span>{service.deliveryDays} أيام</span>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <h6 className="font-semibold text-sm">اختر طريقة الدفع:</h6>
                    <div className="grid grid-cols-2 gap-2">
                      {paymentMethods.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setSelectedPayment(method.id)}
                          className={`border rounded p-2 text-xs hover:border-primary transition-colors ${
                            selectedPayment === method.id 
                              ? 'border-primary bg-primary/5' 
                              : 'border-gray-300'
                          }`}
                        >
                          {method.icon} {method.name}<br />
                          {method.price}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handlePayment}
                    className="w-full bg-secondary text-white hover:bg-emerald-600 mb-3"
                  >
                    <Shield className="ml-2 h-4 w-4" />
                    ادفع بأمان الآن
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="ml-2 h-4 w-4" />
                    تواصل مع البائع
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
