import { Service, User } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

interface ServiceCardProps {
  service: Service & { provider?: User };
  onClick?: () => void;
}

export function ServiceCard({ service, onClick }: ServiceCardProps) {
  const provider = service.provider;

  return (
    <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow" onClick={onClick}>
      <div className="aspect-video bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-4xl">🎨</div>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center mb-3">
          <Avatar className="h-8 w-8 ml-3">
            <AvatarImage src={provider?.profileImage || undefined} />
            <AvatarFallback>{provider?.displayName?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium text-gray-700">
            {provider?.displayName || 'مقدم خدمة'}
          </span>
          <div className="mr-auto flex items-center">
            <Star className="h-3 w-3 text-amber-400 fill-current" />
            <span className="text-xs font-medium text-gray-600 mr-1">
              {Number(service.rating).toFixed(1)}
            </span>
          </div>
        </div>
        
        <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {service.title}
        </h4>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-reverse space-x-2">
            {service.tags?.slice(0, 2).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="text-right">
            <span className="text-sm text-gray-500">يبدأ من</span>
            <div className="font-bold text-lg text-primary">
              ${Number(service.priceUsd).toFixed(0)}
              {service.priceBtc && (
                <>
                  <span className="text-xs text-gray-500 mr-1">أو</span>
                  <span className="text-xs font-medium">{Number(service.priceBtc).toFixed(4)} BTC</span>
                </>
              )}
            </div>
          </div>
          <div className="text-left text-xs text-gray-500">
            <div>مدة التسليم: {service.deliveryDays} أيام</div>
            <div>تم بيعه {service.orderCount} مرة</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
