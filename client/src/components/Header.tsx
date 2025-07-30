import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Bell, Search, Store, Plus, ChevronDown, LogOut, User, Settings } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { signOut } from "@/lib/auth";
import { AuthModal } from "./AuthModal";

interface HeaderProps {
  onShowAuth: () => void;
  onShowAdmin?: () => void;
}

export function Header({ onShowAuth, onShowAdmin }: HeaderProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-reverse space-x-4">
            <div className="bg-primary rounded-lg p-2">
              <Store className="text-white h-5 w-5" />
            </div>
            <h1 className="text-xl font-bold text-primary">سوق الخدمات</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="ابحث عن الخدمات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-10 pl-4"
                dir="rtl"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-reverse space-x-4">
            {user ? (
              <>
                <Button className="bg-secondary text-white hover:bg-emerald-600">
                  <Plus className="ml-2 h-4 w-4" />
                  أضف خدمة
                </Button>
                
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center space-x-reverse space-x-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.profileImage || undefined} />
                      <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium hidden sm:block">{user.displayName}</span>
                    <ChevronDown className="h-3 w-3 text-gray-400" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem>
                      <User className="ml-2 h-4 w-4" />
                      الملف الشخصي
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="ml-2 h-4 w-4" />
                      الإعدادات
                    </DropdownMenuItem>
                    {user.isAdmin && onShowAdmin && (
                      <DropdownMenuItem onClick={onShowAdmin}>
                        <Settings className="ml-2 h-4 w-4" />
                        لوحة الإدارة
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="ml-2 h-4 w-4" />
                      تسجيل الخروج
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button onClick={onShowAuth} className="bg-primary text-white hover:bg-blue-700">
                تسجيل الدخول
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
