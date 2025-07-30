import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { signInWithGoogle } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { Chrome } from "lucide-react";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthModal({ open, onOpenChange }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      onOpenChange(false);
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "مرحباً بك في سوق الخدمات الرقمية",
      });
    } catch (error: any) {
      toast({
        title: "خطأ في تسجيل الدخول",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement email/password authentication
    toast({
      title: "قريباً",
      description: "تسجيل الدخول بالبريد الإلكتروني متاح قريباً",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            {isSignUp ? "إنشاء حساب جديد" : "مرحباً بك"}
          </DialogTitle>
          <p className="text-center text-gray-600">
            {isSignUp ? "انضم إلى منصة الخدمات الرقمية" : "سجل دخولك أو أنشئ حساب جديد"}
          </p>
        </DialogHeader>
        
        <div className="space-y-4">
          <Button 
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-red-600 text-white hover:bg-red-700"
          >
            <Chrome className="ml-2 h-4 w-4" />
            {isSignUp ? "إنشاء حساب بجوجل" : "تسجيل الدخول بجوجل"}
          </Button>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-background text-muted-foreground">أو</span>
            </div>
          </div>
          
          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الإلكتروني"
                required
                dir="rtl"
              />
            </div>
            <div>
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                required
                dir="rtl"
              />
            </div>
            
            <Button type="submit" className="w-full bg-primary hover:bg-blue-700">
              {isSignUp ? "إنشاء حساب" : "تسجيل الدخول"}
            </Button>
          </form>
          
          <div className="text-center">
            <Button variant="link" className="text-primary">
              هل نسيت كلمة المرور؟
            </Button>
          </div>
          
          <div className="text-center text-gray-600">
            {isSignUp ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"}
            <Button 
              variant="link" 
              className="text-primary font-semibold"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? "تسجيل الدخول" : "إنشاء حساب جديد"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
