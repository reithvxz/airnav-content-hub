'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

export default function MyPointsPage() {
  const [data, setData] = useState({ totalPoints: 0, pointTransactions: [] });

  useEffect(() => {
    fetch('/api/stats')
      .then(r => r.json())
      .then(d => {
        if (d.error) {
          setData({ totalPoints: 0, pointTransactions: [] });
        } else {
          setData(d);
        }
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">Poin Saya</h1>
        <p className="text-gray-500 text-sm mt-1">Pantau riwayat perolehan poin kontribusimu.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-[#0B2545] to-[#1a4073] text-white border-0">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-blue-100">Total Poin Kontribusi</CardTitle>
            <Award className="h-4 w-4 text-blue-200" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{data.totalPoints}</div>
            <p className="text-xs text-blue-200 mt-2 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" /> Poin Terkumpul
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Perolehan Poin</CardTitle>
        </CardHeader>
        <CardContent>
          {(data.pointTransactions || []).length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm">
              No points earned yet. Start contributing to earn points!
            </div>
          ) : (
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Content Title</th>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium text-right">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.pointTransactions || []).map((tx: any) => (
                    <tr key={tx.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                        {format(new Date(tx.created_at), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#0B2545]">
                        {tx.submission?.title}
                      </td>
                      <td className="px-4 py-3">
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tx.category.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-green-600">
                        +{tx.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
