'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle2, XCircle } from 'lucide-react';
import { format } from 'date-fns';

export default function AllContentPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/submissions')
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
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">All Content</h1>
        <p className="text-gray-500 text-sm mt-1">Read-only view of all submissions and their statuses.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {submissions.length === 0 ? (
          <div className="col-span-full text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">No content available.</p>
          </div>
        ) : (
          submissions.map((sub) => (
            <Card key={sub.id} className="overflow-hidden flex flex-col">
              <div className="aspect-video w-full bg-gray-100 relative">
                {sub.media?.[0]?.file_type === 'image' ? (
                  <img src={sub.media[0].file_url} alt="Cover" className="w-full h-full object-cover" />
                ) : sub.media?.[0]?.file_type === 'video' ? (
                  <video src={sub.media[0].file_url} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">No Media</div>
                )}
                <div className="absolute top-2 right-2">
                  {getStatusBadge(sub.status)}
                </div>
              </div>
              <CardContent className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#0B2545] line-clamp-1">{sub.title}</h3>
                  <div className="text-xs font-medium text-gray-500 uppercase mt-1">
                    {sub.category.replace('_', ' ')}
                  </div>
                  {sub.status === 'PUBLISHED' && sub.caption && (
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">{sub.caption}</p>
                  )}
                </div>
                <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                  <p>By {sub.submitter?.name}</p>
                  <p>{format(new Date(sub.created_at), 'MMM d, yyyy')}</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
