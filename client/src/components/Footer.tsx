import { Store, Twitter, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-reverse space-x-3 mb-6">
              <div className="bg-primary rounded-lg p-2">
                <Store className="text-white h-5 w-5" />
              </div>
              <h4 className="text-xl font-bold">سوق الخدمات</h4>
            </div>
            <p className="text-gray-400 mb-4">منصة رائدة للخدمات الرقمية في العالم العربي</p>
            <div className="flex space-x-reverse space-x-4">
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">الخدمات</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">البرمجة والتطوير</a></li>
              <li><a href="#" className="hover:text-white">التصميم والإبداع</a></li>
              <li><a href="#" className="hover:text-white">التسويق الرقمي</a></li>
              <li><a href="#" className="hover:text-white">الكتابة والترجمة</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">المساعدة</h5>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">مركز المساعدة</a></li>
              <li><a href="#" className="hover:text-white">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-white">شروط الاستخدام</a></li>
              <li><a href="#" className="hover:text-white">اتصل بنا</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="font-bold mb-4">نشرة إخبارية</h5>
            <p className="text-gray-400 mb-4">اشترك لتلقي آخر الأخبار والعروض</p>
            <div className="flex">
              <Input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 rounded-l-none bg-gray-800 text-white border-gray-700"
                dir="rtl"
              />
              <Button className="bg-primary rounded-r-none hover:bg-blue-700">
                اشترك
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 سوق الخدمات الرقمية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
