'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Clock, CheckCircle2, XCircle, Send } from 'lucide-react';
import { format } from 'date-fns';

export default function MyContentPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/submissions?asCreator=true')
      .then(r => r.json())
      .then(d => setSubmissions(d.submissions || []));
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING_SEKRE':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200 border-0"><Clock className="w-3 h-3 mr-1"/> Pending Sekre</Badge>;
      case 'PENDING_KETUA':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-0"><Clock className="w-3 h-3 mr-1"/> Pending Ketua</Badge>;
      case 'REJECTED':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200 border-0"><XCircle className="w-3 h-3 mr-1"/> Rejected</Badge>;
      case 'PUBLISHED':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-0"><CheckCircle2 className="w-3 h-3 mr-1"/> Published</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B2545]">My Content</h1>
          <p className="text-gray-500 text-sm mt-1">Track the status of your submissions.</p>
        </div>
        <Link href="/employee/content/new">
          <Button className="bg-[#3B5BFF] hover:bg-[#2A44CC] text-white">
            <Plus className="mr-2 h-4 w-4" />
            New Submission
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {submissions.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">You haven't submitted any content yet.</p>
          </div>
        ) : (
          submissions.map((sub) => (
            <Card key={sub.id} className="overflow-hidden">
              <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-48 h-48 sm:h-auto bg-gray-100 shrink-0">
                  {sub.media?.[0]?.file_type === 'image' ? (
                    <img src={sub.media[0].file_url} alt="Cover" className="w-full h-full object-cover" />
                  ) : sub.media?.[0]?.file_type === 'video' ? (
                    <video src={sub.media[0].file_url} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Media</div>
                  )}
                </div>
                <CardContent className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-[#0B2545]">{sub.title}</h3>
                        <p className="text-sm text-gray-500 font-medium mt-1">{sub.category.replace('_', ' ')}</p>
                      </div>
                      {getStatusBadge(sub.status)}
                    </div>
                    
                    {sub.status === 'REJECTED' && sub.rejection_reason && (
                      <div className="mt-3 bg-red-50 text-red-700 p-3 rounded-lg text-sm border border-red-100">
                        <span className="font-semibold">Reason for rejection:</span> {sub.rejection_reason}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t flex flex-wrap items-center justify-between gap-4 text-sm text-gray-500">
                    <div>
                      Submitted on {format(new Date(sub.created_at), 'MMM d, yyyy')}
                    </div>
                    {sub.status === 'REJECTED' && (
                      <Link href={`/employee/content/new?duplicate=${sub.id}`}>
                        <Button variant="outline" size="sm" className="h-8">
                          <Send className="w-3 h-3 mr-2" />
                          Resubmit
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
