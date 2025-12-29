import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Store, Factory, ArrowRight, UserCircle, Megaphone, Bike, Landmark, Building2, Warehouse, ShieldCheck, Lock, User, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from "sonner@2.0.3";
import { useAuth } from '../contexts/AuthContext';
import { getDefaultRoute } from '../config/routes';

type DashboardRole = 'darkstore' | 'production' | 'merch' | 'rider' | 'finance' | 'vendor' | 'warehouse' | 'admin';

interface LoginScreenProps {}

const CREDENTIALS = {
  admin: { id: 'admin', pass: 'admin123', name: 'Admin Operations' },
  warehouse: { id: 'warehouse', pass: 'pass123', name: 'Warehouse Ops' },
  production: { id: 'production', pass: 'pass123', name: 'Production' },
  darkstore: { id: 'darkstore', pass: 'pass123', name: 'Darkstore Ops' },
  rider: { id: 'rider', pass: 'pass123', name: 'Rider Fleet' },
  vendor: { id: 'vendor', pass: 'pass123', name: 'Vendor & Supplier' },
  finance: { id: 'finance', pass: 'pass123', name: 'Finance' },
  merch: { id: 'merch', pass: 'pass123', name: 'Merch & Promo' },
};

const SUPER_ADMIN_CREDS = { id: 'superadmin', pass: 'master123', name: 'Super Admin' };

export function LoginScreen({}: LoginScreenProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'darkstore' | 'production' | 'merch' | 'rider' | 'finance' | 'vendor' | 'warehouse' | 'admin' | 'super_admin' | null>(null);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Redirect if already authenticated (but only if we're on the login page and not actively logging in)
  const { isAuthenticated, currentRole } = useAuth();
  React.useEffect(() => {
    // Only redirect if authenticated, on login page, and not currently in the login process
    if (isAuthenticated && currentRole && location.pathname === '/login' && !selectedRole && !isLoading) {
      const from = (location.state as any)?.from?.pathname;
      navigate(from || getDefaultRoute(currentRole), { replace: true });
    }
  }, [isAuthenticated, currentRole, navigate, location, selectedRole, isLoading]);

  const handleRoleSelect = (role: 'darkstore' | 'production' | 'merch' | 'rider' | 'finance' | 'vendor' | 'warehouse' | 'admin' | 'super_admin') => {
    setSelectedRole(role);
    setUserId('');
    setPassword('');
    // Clear any old auth state when selecting a new role to prevent redirect issues
    if (isAuthenticated && currentRole && currentRole !== role && role !== 'super_admin') {
      // User is switching roles, clear old auth to prevent redirect
      localStorage.removeItem('auth');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setIsLoading(true);

    setTimeout(() => {
      // Super Admin Logic
      if (selectedRole === 'super_admin') {
        if (userId === SUPER_ADMIN_CREDS.id && password === SUPER_ADMIN_CREDS.pass) {
          toast.success("Welcome, Super Admin");
          login('admin', true);
          const from = (location.state as any)?.from?.pathname;
          navigate(from || getDefaultRoute('admin'), { replace: true });
        } else {
          toast.error("Invalid Super Admin Credentials");
          setIsLoading(false);
        }
        return;
      }

      // Regular Role Logic
      const correctCreds = CREDENTIALS[selectedRole as keyof typeof CREDENTIALS];
      
      if (userId === correctCreds.id && password === correctCreds.pass) {
        toast.success(`Welcome to ${correctCreds.name}`);
        // Ensure we use the selectedRole, not currentRole from context
        const roleToLogin = selectedRole as DashboardRole;
        // Calculate target route BEFORE calling login (to avoid useEffect interference)
        const from = (location.state as any)?.from?.pathname;
        const targetRoute = from || getDefaultRoute(roleToLogin);
        // Login and navigate immediately
        login(roleToLogin, false);
        // Use setTimeout to ensure navigation happens after state update
        setTimeout(() => {
          navigate(targetRoute, { replace: true });
        }, 0);
      } else {
        toast.error("Invalid ID or Password");
        setIsLoading(false);
      }
    }, 800);
  };

  // Helper to pre-fill for testing
  const quickLogin = () => {
    if (selectedRole === 'super_admin') {
      toast.success("Test Login: Super Admin");
      login('admin', true);
      navigate(getDefaultRoute('admin'), { replace: true });
    } else if (selectedRole) {
      const role = selectedRole as DashboardRole;
      toast.success(`Test Login: ${CREDENTIALS[role as keyof typeof CREDENTIALS].name}`);
      login(role, false);
      navigate(getDefaultRoute(role), { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full overflow-hidden border border-[#E0E0E0] flex flex-col md:flex-row">
        
        {/* Left Side: Role Selection */}
        <div className="w-full md:w-2/3 p-6 md:p-8 bg-[#FAFAFA] md:border-r border-[#E0E0E0] overflow-y-auto max-h-[80vh] custom-scrollbar flex flex-col">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#212121]">Select Department</h1>
            <p className="text-[#757575] text-sm">Choose your operational unit to log in.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {/* 1. Admin */}
            <button
              onClick={() => handleRoleSelect('admin')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'admin' 
                  ? "border-[#e11d48] bg-rose-50 ring-1 ring-[#e11d48]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#e11d48]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'admin' ? "bg-[#e11d48] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#e11d48]"
              )}>
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'admin' ? "text-[#e11d48]" : "text-[#212121]")}>Admin Operations</h3>
              </div>
            </button>

            {/* 2. Warehouse */}
            <button
              onClick={() => handleRoleSelect('warehouse')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'warehouse' 
                  ? "border-[#0891b2] bg-[#CFFAFE] ring-1 ring-[#0891b2]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#0891b2]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'warehouse' ? "bg-[#0891b2] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#0891b2]"
              )}>
                <Warehouse size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'warehouse' ? "text-[#0891b2]" : "text-[#212121]")}>Warehouse Ops</h3>
              </div>
            </button>

            {/* 3. Production */}
            <button
              onClick={() => handleRoleSelect('production')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'production' 
                  ? "border-[#16A34A] bg-[#F0FDF4] ring-1 ring-[#16A34A]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#16A34A]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'production' ? "bg-[#16A34A] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#16A34A]"
              )}>
                <Factory size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'production' ? "text-[#16A34A]" : "text-[#212121]")}>Production</h3>
              </div>
            </button>

            {/* 4. Darkstore */}
            <button
              onClick={() => handleRoleSelect('darkstore')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'darkstore' 
                  ? "border-[#1677FF] bg-[#F0F7FF] ring-1 ring-[#1677FF]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#1677FF]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'darkstore' ? "bg-[#1677FF] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#1677FF]"
              )}>
                <Store size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'darkstore' ? "text-[#1677FF]" : "text-[#212121]")}>Darkstore Ops</h3>
              </div>
            </button>

            {/* 5. Rider Fleet */}
            <button
              onClick={() => handleRoleSelect('rider')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'rider' 
                  ? "border-[#F97316] bg-[#FFF7ED] ring-1 ring-[#F97316]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#F97316]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'rider' ? "bg-[#F97316] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#F97316]"
              )}>
                <Bike size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'rider' ? "text-[#F97316]" : "text-[#212121]")}>Rider Fleet</h3>
              </div>
            </button>

            {/* 6. Vendor & Supplier */}
            <button
              onClick={() => handleRoleSelect('vendor')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'vendor' 
                  ? "border-[#4F46E5] bg-[#EEF2FF] ring-1 ring-[#4F46E5]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#4F46E5]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'vendor' ? "bg-[#4F46E5] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#4F46E5]"
              )}>
                <Building2 size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'vendor' ? "text-[#4F46E5]" : "text-[#212121]")}>Vendor & Supplier</h3>
              </div>
            </button>

            {/* 7. Finance */}
             <button
              onClick={() => handleRoleSelect('finance')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'finance' 
                  ? "border-[#14B8A6] bg-[#F0FDFA] ring-1 ring-[#14B8A6]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#14B8A6]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'finance' ? "bg-[#14B8A6] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#14B8A6]"
              )}>
                <Landmark size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'finance' ? "text-[#14B8A6]" : "text-[#212121]")}>Finance</h3>
              </div>
            </button>

            {/* 8. Merch & Promo */}
            <button
              onClick={() => handleRoleSelect('merch')}
              className={cn(
                "w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all hover:shadow-md text-left group",
                selectedRole === 'merch' 
                  ? "border-[#7C3AED] bg-[#F3E8FF] ring-1 ring-[#7C3AED]" 
                  : "border-[#E0E0E0] bg-white hover:border-[#7C3AED]/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                selectedRole === 'merch' ? "bg-[#7C3AED] text-white" : "bg-[#F5F5F5] text-[#757575] group-hover:text-[#7C3AED]"
              )}>
                <Megaphone size={20} />
              </div>
              <div>
                <h3 className={cn("font-bold text-sm", selectedRole === 'merch' ? "text-[#7C3AED]" : "text-[#212121]")}>Merch & Promo</h3>
              </div>
            </button>
          </div>

          <div className="mt-auto pt-4 border-t border-[#E0E0E0]">
            <button
              onClick={() => handleRoleSelect('super_admin')}
              className={cn(
                "w-full p-3 rounded-lg border-2 border-dashed flex items-center justify-center gap-3 transition-all",
                selectedRole === 'super_admin'
                  ? "border-gray-800 bg-gray-50 text-gray-900 ring-1 ring-gray-800"
                  : "border-gray-300 text-gray-500 hover:border-gray-800 hover:text-gray-900"
              )}
            >
              <ShieldAlert size={18} />
              <span className="font-bold text-sm">Super Admin Access</span>
            </button>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/3 bg-white p-8 flex flex-col justify-center border-l border-[#E0E0E0]">
           {selectedRole ? (
             <form onSubmit={handleLogin} className="space-y-6">
                <div className="text-center mb-4">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transition-colors",
                    selectedRole === 'super_admin' ? "bg-gray-900" :
                    selectedRole === 'admin' ? "bg-[#e11d48]" :
                    selectedRole === 'warehouse' ? "bg-[#0891b2]" :
                    selectedRole === 'production' ? "bg-[#16A34A]" :
                    selectedRole === 'darkstore' ? "bg-[#1677FF]" :
                    selectedRole === 'rider' ? "bg-[#F97316]" :
                    selectedRole === 'vendor' ? "bg-[#4F46E5]" :
                    selectedRole === 'finance' ? "bg-[#14B8A6]" : "bg-[#7C3AED]"
                  )}>
                    {selectedRole === 'super_admin' && <ShieldAlert className="text-white w-8 h-8" />}
                    {selectedRole === 'admin' && <ShieldCheck className="text-white w-8 h-8" />}
                    {selectedRole === 'warehouse' && <Warehouse className="text-white w-8 h-8" />}
                    {selectedRole === 'production' && <Factory className="text-white w-8 h-8" />}
                    {selectedRole === 'darkstore' && <Store className="text-white w-8 h-8" />}
                    {selectedRole === 'rider' && <Bike className="text-white w-8 h-8" />}
                    {selectedRole === 'vendor' && <Building2 className="text-white w-8 h-8" />}
                    {selectedRole === 'finance' && <Landmark className="text-white w-8 h-8" />}
                    {selectedRole === 'merch' && <Megaphone className="text-white w-8 h-8" />}
                  </div>
                  <h2 className="text-2xl font-bold text-[#212121]">
                    {selectedRole === 'super_admin' ? 'Super Admin' : CREDENTIALS[selectedRole as keyof typeof CREDENTIALS].name}
                  </h2>
                  <p className="text-sm text-[#757575]">
                    {selectedRole === 'super_admin' ? 'Master Control Access' : 'Secure Access Portal'}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#757575] uppercase mb-1">
                      {selectedRole === 'super_admin' ? 'Master ID' : 'Employee ID'}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" size={18} />
                      <input 
                        type="text" 
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        placeholder={selectedRole === 'super_admin' ? 'e.g. superadmin' : 'e.g. admin'}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#E0E0E0] focus:border-[#212121] focus:ring-1 focus:ring-[#212121] outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#757575] uppercase mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]" size={18} />
                      <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-[#E0E0E0] focus:border-[#212121] focus:ring-1 focus:ring-[#212121] outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={cn(
                      "w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all text-white shadow-lg",
                      isLoading ? "opacity-70 cursor-wait" : "hover:translate-y-[-1px]",
                       selectedRole === 'super_admin' ? "bg-gray-900 hover:bg-black" :
                       selectedRole === 'admin' ? "bg-[#e11d48] hover:bg-[#be123c]" :
                       selectedRole === 'warehouse' ? "bg-[#0891b2] hover:bg-[#0e7490]" :
                       selectedRole === 'production' ? "bg-[#16A34A] hover:bg-[#15803d]" :
                       selectedRole === 'darkstore' ? "bg-[#1677FF] hover:bg-[#0958d9]" :
                       selectedRole === 'rider' ? "bg-[#F97316] hover:bg-[#c2410c]" :
                       selectedRole === 'vendor' ? "bg-[#4F46E5] hover:bg-[#4338ca]" :
                       selectedRole === 'finance' ? "bg-[#14B8A6] hover:bg-[#0f766e]" : "bg-[#7C3AED] hover:bg-[#6d28d9]"
                    )}
                  >
                    {isLoading ? "Authenticating..." : selectedRole === 'super_admin' ? "Access Master Control" : "Login to Dashboard"}
                    {!isLoading && <ArrowRight size={16} />}
                  </button>
                  <div className="mt-4 text-center">
                    <p className="text-xs text-[#757575] bg-[#F5F5F5] inline-block px-3 py-1 rounded border border-[#E0E0E0]">
                      Hint: {selectedRole === 'super_admin' ? `${SUPER_ADMIN_CREDS.id} / ${SUPER_ADMIN_CREDS.pass}` : `${CREDENTIALS[selectedRole as keyof typeof CREDENTIALS].id} / ${CREDENTIALS[selectedRole as keyof typeof CREDENTIALS].pass}`}
                    </p>
                  </div>
                  
                  <button
                    type="button"
                    onClick={quickLogin}
                    className="w-full mt-2 py-2 rounded-xl font-bold text-sm border-2 border-dashed border-gray-300 text-gray-500 hover:border-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                  >
                    ⚡ Quick Test Login
                  </button>
                </div>
             </form>
           ) : (
             <div className="flex flex-col items-center justify-center text-center h-full opacity-50">
               <div className="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-4">
                 <UserCircle className="text-[#A3A3A3] w-8 h-8" />
               </div>
               <p className="font-medium text-[#212121]">No Department Selected</p>
               <p className="text-sm text-[#757575]">Please select your role or Super Admin Access.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
