'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileImage, CheckCircle, ArrowRight } from 'lucide-react';

export default function KetuaDashboard() {
  const [stats, setStats] = useState({ pendingApproval: 0 });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/submissions?status=PENDING_KETUA')
      .then(r => r.json())
      .then(d => {
        const submissions = d.submissions || [];
        setStats({
          pendingApproval: submissions.length,
        });
        setRecentActivities(submissions.slice(0, 5));
      });
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-tr from-[#3b5bff] via-[#2143e8] to-[#122894] rounded-3xl p-8 sm:p-10 text-white shadow-float relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 transform hover:scale-[1.01] transition-transform duration-500">
        <div className="relative z-10 flex-1 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium mb-4">
            <CheckCircle size={16} /> <span>Executive Approval</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            Selamat Pagi, Ketua! 👑
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium">
            Berikan persetujuan akhir agar konten kreatif tim dapat segera dipublikasikan ke audiens.
          </p>
        </div>
        <Link href="/ketua/approvals" className="relative z-10 shrink-0">
          <Button className="bg-emerald-400 text-emerald-950 hover:bg-emerald-300 hover:scale-105 transition-all shadow-xl rounded-2xl font-bold px-8 py-7 h-auto text-lg w-full md:w-auto flex items-center gap-2 group">
            <CheckCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            Mulai Approval
          </Button>
        </Link>
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-300 opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 left-1/4 w-64 h-64 bg-indigo-400 opacity-20 rounded-full blur-2xl"></div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-bold text-gray-500 uppercase tracking-wider">Menunggu Approval</CardTitle>
            <div className="bg-blue-100 p-2.5 rounded-2xl text-blue-600 shadow-inner">
              <FileImage className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-5xl font-black text-brand-dark drop-shadow-sm">{stats.pendingApproval}</div>
            <p className="text-sm text-gray-500 mt-2 font-medium">Konten siap dipublikasikan</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-soft border-0 ring-1 ring-gray-100">
          <CardHeader className="border-b border-gray-50 bg-gray-50/50">
            <CardTitle className="text-lg font-bold text-brand-dark flex items-center justify-between">
              Tugas Terkini
              <Link href="/ketua/approvals" className="text-brand-blue text-sm hover:underline font-semibold flex items-center">
                Lihat Antrean <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <CheckCircle className="w-6 h-6 text-emerald-600 group-hover:text-emerald-700 transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-brand-blue transition-colors">{activity.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">Oleh: <span className="font-semibold text-gray-700">{activity.submitter?.name}</span></p>
                    </div>
                    <div className="text-xs font-semibold text-gray-400 shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      {new Date(activity.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
                  <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="text-gray-300 w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-gray-700 mb-1">Tidak Ada Antrean</h3>
                  <p className="text-sm text-gray-500 font-medium">Semua tugas approval sudah diselesaikan.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
