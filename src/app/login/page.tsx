'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Camera, Send } from 'lucide-react';

export default function LoginPage() {
  const [nik, setNik] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nik, password }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success('Login successful');
        router.push(`/${data.role}`);
      } else {
        toast.error(data.error || 'Login failed');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[1200px] min-h-[600px] bg-white rounded-[2.5rem] shadow-float flex overflow-hidden">
        
        {/* Left Side - Branding / Decorative */}
        <div className="hidden lg:flex w-1/2 relative ig-gradient p-12 flex-col justify-between overflow-hidden">
          {/* Background Decorative Circles */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-yellow-400/30 blur-3xl rounded-full"></div>
          
          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-2">
              AirNav<span className="text-yellow-300">.</span> Hub
            </h1>
            <p className="text-white/80 mt-2 font-medium">Digitalization Portal</p>
          </div>

          <div className="relative z-10 max-w-sm">
            <div className="inline-flex items-center justify-center p-3 bg-white/20 backdrop-blur-md rounded-2xl mb-6 shadow-xl border border-white/30">
              <Camera className="text-white w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-white leading-tight mb-4 drop-shadow-md">
              Create.<br />Inspire.<br />Connect.
            </h2>
            <p className="text-white/90 text-lg font-medium leading-relaxed">
              Platform manajemen konten kreatif untuk tim operasional AirNav Indonesia.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 xl:p-20 flex flex-col justify-center bg-white">
          <div className="max-w-sm w-full mx-auto">
            <div className="lg:hidden mb-8 text-center">
              <h1 className="text-3xl font-extrabold text-brand-dark tracking-tight">AirNav Content Hub</h1>
              <p className="text-gray-500 mt-2 text-sm font-medium">Masuk untuk melanjutkan</p>
            </div>
            
            <div className="mb-10 hidden lg:block">
              <h2 className="text-3xl font-extrabold text-brand-dark mb-2">Welcome back</h2>
              <p className="text-gray-500 font-medium">Please enter your details to sign in.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="nik" className="text-sm font-bold text-gray-700">NIK (Username)</Label>
                <Input
                  id="nik"
                  placeholder="Enter your NIK"
                  value={nik}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNik(e.target.value)}
                  required
                  className="bg-gray-50/50 border-gray-200 focus-visible:ring-brand-blue rounded-xl h-12 px-4 shadow-sm"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-bold text-gray-700">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  required
                  className="bg-gray-50/50 border-gray-200 focus-visible:ring-brand-blue rounded-xl h-12 px-4 shadow-sm"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-brand-blue hover:bg-blue-600 text-white rounded-xl h-12 text-base font-bold shadow-float hover:shadow-lg transition-all mt-4"
                disabled={loading}
              >
                {loading ? 'Signing in...' : (
                  <>
                    Sign In <Send className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            <p className="mt-12 text-center text-xs font-semibold text-gray-400">
              &copy; {new Date().getFullYear()} AirNav Indonesia.<br/>Surabaya Branch Operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
