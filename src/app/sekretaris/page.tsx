'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileImage, Clock, ArrowRight } from 'lucide-react';

export default function SekretarisDashboard() {
  const [stats, setStats] = useState({ pendingReview: 0 });
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/submissions?status=PENDING_SEKRE')
      .then(r => r.json())
      .then(d => {
        const submissions = d.submissions || [];
        setStats({
          pendingReview: submissions.length,
        });
        setRecentActivities(submissions.slice(0, 5));
      });
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#0B2545] to-[#134074] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="relative z-10 flex-1 max-w-xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Halo, Sekretaris! 📝</h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">Periksa konten dari tim dan tambahkan caption sebelum diteruskan ke Ketua.</p>
        </div>
        <Link href="/sekretaris/queue" className="relative z-10 shrink-0">
          <Button className="bg-amber-500 text-white hover:bg-amber-600 hover:scale-105 transition-all shadow-lg rounded-xl font-semibold px-6 py-6 h-auto text-base w-full md:w-auto">
            <Clock className="mr-2 h-5 w-5" />
            Mulai Review
          </Button>
        </Link>
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 right-32 w-48 h-48 bg-amber-500 opacity-20 rounded-full blur-2xl"></div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-8 -mt-8"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-semibold text-gray-500">Menunggu Review</CardTitle>
            <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
              <FileImage className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-extrabold text-[#0B2545]">{stats.pendingReview}</div>
            <p className="text-xs text-gray-500 mt-2 font-medium">Konten yang butuh caption darimu</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="rounded-2xl border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#0B2545]">Tugas Terkini</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-start gap-4 p-4 rounded-xl bg-amber-50/50 border border-amber-100 hover:bg-amber-100/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">{activity.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">Diajukan oleh: <span className="font-medium">{activity.submitter?.name}</span></p>
                    </div>
                    <div className="text-xs text-gray-400 shrink-0 whitespace-nowrap">
                      {new Date(activity.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <Clock className="text-gray-400 w-6 h-6" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Belum ada tugas review baru.</p>
                </div>
              )}
              
              <Link href="/sekretaris/queue" className="mt-4 text-amber-600 text-sm font-semibold hover:underline flex items-center justify-center w-full">
                Lihat antrean <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
