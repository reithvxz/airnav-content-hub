'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileImage, Award, Plus, ArrowRight } from 'lucide-react';

export default function EmployeeDashboard() {
  const [stats, setStats] = useState({ totalPoints: 0, pendingContent: 0, publishedContent: 0 });

  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    // Fetch stats
    Promise.all([
      fetch('/api/stats').then(r => r.json()),
      fetch('/api/submissions?asCreator=true').then(r => r.json())
    ]).then(([statsData, submissionsData]) => {
      const submissions = submissionsData.submissions || [];
      setStats({
        totalPoints: statsData.totalPoints || 0,
        pendingContent: submissions.filter((s: any) => s.status.startsWith('PENDING')).length,
        publishedContent: submissions.filter((s: any) => s.status === 'PUBLISHED').length,
      });
      // Get the 5 most recent activities
      setRecentActivities(submissions.slice(0, 5));
    });
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#0B2545] to-[#134074] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="relative z-10 flex-1 max-w-xl">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Selamat Datang! 👋</h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">Pantau kontribusi kontenmu dan kumpulkan lebih banyak poin bersama tim. Unggah konten secara rutin untuk mencapai target.</p>
        </div>
        <Link href="/employee/content/new" className="relative z-10 shrink-0">
          <Button className="bg-white text-[#0B2545] hover:bg-blue-50 hover:scale-105 transition-all shadow-lg rounded-xl font-semibold px-6 py-6 h-auto text-base w-full md:w-auto">
            <Plus className="mr-2 h-5 w-5" />
            Unggah Konten
          </Button>
        </Link>
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 right-32 w-48 h-48 bg-[#3B5BFF] opacity-20 rounded-full blur-2xl"></div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-bl-full -mr-8 -mt-8"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-semibold text-gray-500">Total Poin</CardTitle>
            <div className="bg-yellow-100 p-2 rounded-xl text-yellow-600">
              <Award className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-extrabold text-[#0B2545]">{stats.totalPoints}</div>
            <p className="text-xs text-gray-500 mt-2 font-medium">Kumpulkan terus poinmu!</p>
          </CardContent>
        </Card>
        
        <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -mr-8 -mt-8"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-semibold text-gray-500">Menunggu Review</CardTitle>
            <div className="bg-blue-100 p-2 rounded-xl text-blue-600">
              <FileImage className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-extrabold text-[#0B2545]">{stats.pendingContent}</div>
            <p className="text-xs text-gray-500 mt-2 font-medium">Konten dalam antrean persetujuan</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-bl-full -mr-8 -mt-8"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-semibold text-gray-500">Konten Terbit</CardTitle>
            <div className="bg-green-100 p-2 rounded-xl text-green-600">
              <FileImage className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-4xl font-extrabold text-[#0B2545]">{stats.publishedContent}</div>
            <p className="text-xs text-gray-500 mt-2 font-medium">Berhasil tayang di Instagram</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="rounded-2xl border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-[#0B2545]">Aktivitas Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/80 border border-gray-100 hover:bg-gray-100 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-[#134074]/10 flex items-center justify-center shrink-0">
                      <FileImage className="w-5 h-5 text-[#134074]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">{activity.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">Status: <span className="font-medium text-[#134074]">{activity.status.replace(/_/g, ' ')}</span></p>
                    </div>
                    <div className="text-xs text-gray-400 shrink-0 whitespace-nowrap">
                      {new Date(activity.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <FileImage className="text-gray-400 w-6 h-6" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Belum ada aktivitas konten.</p>
                </div>
              )}
              
              <Link href="/employee/content" className="mt-4 text-[#134074] text-sm font-semibold hover:underline flex items-center justify-center w-full">
                Lihat semua konten <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
