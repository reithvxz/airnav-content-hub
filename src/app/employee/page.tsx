'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileImage, Award, Plus, ArrowRight, Camera, CheckCircle, Clock } from 'lucide-react';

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
      <div className="ig-gradient rounded-3xl p-8 sm:p-10 text-white shadow-ig relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 transform hover:scale-[1.01] transition-transform duration-500">
        <div className="relative z-10 flex-1 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-medium mb-4">
            <Camera size={16} /> <span>Creator Portal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
            Ready to Inspire? ✨
          </h1>
          <p className="text-white/90 text-sm sm:text-base leading-relaxed font-medium">
            Tingkatkan kreativitasmu, kumpulkan poin, dan biarkan kontenmu bersinar di platform AirNav. Setiap karyamu sangat berharga!
          </p>
        </div>
        <Link href="/employee/content/new" className="relative z-10 shrink-0">
          <Button className="bg-white text-[#bc1888] hover:bg-gray-50 hover:scale-105 transition-all shadow-xl rounded-2xl font-bold px-8 py-7 h-auto text-lg w-full md:w-auto flex items-center gap-2 group">
            <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
            Upload Konten
          </Button>
        </Link>
        {/* Decorative elements */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-white opacity-20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 left-1/4 w-64 h-64 bg-yellow-300 opacity-20 rounded-full blur-2xl"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-yellow-400/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Poin</CardTitle>
            <div className="bg-yellow-100 p-2.5 rounded-2xl text-yellow-600 shadow-inner">
              <Award className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-5xl font-black text-brand-dark drop-shadow-sm">{stats.totalPoints}</div>
            <p className="text-sm text-gray-500 mt-2 font-medium flex items-center gap-1">
              <span className="text-green-500 font-bold">+15%</span> dari bulan lalu
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-bold text-gray-500 uppercase tracking-wider">Menunggu Review</CardTitle>
            <div className="bg-blue-100 p-2.5 rounded-2xl text-blue-600 shadow-inner">
              <Clock className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-5xl font-black text-brand-dark drop-shadow-sm">{stats.pendingContent}</div>
            <p className="text-sm text-gray-500 mt-2 font-medium">Dalam antrean persetujuan</p>
          </CardContent>
        </Card>

        <Card className="hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-green-500/20 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <CardTitle className="text-sm font-bold text-gray-500 uppercase tracking-wider">Konten Terbit</CardTitle>
            <div className="bg-green-100 p-2.5 rounded-2xl text-green-600 shadow-inner">
              <CheckCircle className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-5xl font-black text-brand-dark drop-shadow-sm">{stats.publishedContent}</div>
            <p className="text-sm text-gray-500 mt-2 font-medium">Tayang di Instagram 🚀</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-soft border-0 ring-1 ring-gray-100">
          <CardHeader className="border-b border-gray-50 bg-gray-50/50">
            <CardTitle className="text-lg font-bold text-brand-dark flex items-center justify-between">
              Aktivitas Terakhir
              <Link href="/employee/content" className="text-brand-blue text-sm hover:underline font-semibold flex items-center">
                Lihat Semua <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                      <FileImage className="w-6 h-6 text-gray-500 group-hover:text-brand-blue transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-brand-blue transition-colors">{activity.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                        {activity.status.replace(/_/g, ' ')}
                      </p>
                    </div>
                    <div className="text-xs font-semibold text-gray-400 shrink-0 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      {new Date(activity.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
                  <div className="w-16 h-16 bg-white shadow-sm rounded-full flex items-center justify-center mb-4">
                    <Camera className="text-gray-300 w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-gray-700 mb-1">Belum Ada Konten</h3>
                  <p className="text-sm text-gray-500 font-medium max-w-[200px]">Mulai upload karyamu dan kumpulkan poin!</p>
                  <Link href="/employee/content/new" className="mt-4">
                    <Button variant="outline" className="rounded-xl border-gray-200 text-gray-600 font-semibold shadow-sm hover:text-brand-blue hover:border-blue-200">
                      Upload Sekarang
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
