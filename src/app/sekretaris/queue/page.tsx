'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function ReviewQueuePage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [actionData, setActionData] = useState<{ [key: string]: { caption: string, reason: string } }>({});

  const fetchQueue = () => {
    fetch('/api/submissions?status=PENDING_SEKRE')
      .then(r => r.json())
      .then(d => setSubmissions(d.submissions || []));
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    const data = actionData[id] || { caption: '', reason: '' };
    
    if (action === 'approve' && !data.caption) {
      toast.error('Caption is required for approval');
      return;
    }
    if (action === 'reject' && !data.reason) {
      toast.error('Reason is required for rejection');
      return;
    }

    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...data }),
      });

      if (res.ok) {
        toast.success(`Submission ${action === 'approve' ? 'approved' : 'rejected'}`);
        fetchQueue();
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Action failed');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    }
  };

  const updateActionData = (id: string, field: 'caption' | 'reason', value: string) => {
    setActionData(prev => ({
      ...prev,
      [id]: { ...(prev[id] || { caption: '', reason: '' }), [field]: value }
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">Review Queue</h1>
        <p className="text-gray-500 text-sm mt-1">Review content, write Instagram captions, or reject submissions.</p>
      </div>

      <div className="grid gap-6">
        {submissions.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">The queue is empty! Great job.</p>
          </div>
        ) : (
          submissions.map((sub) => (
            <Card key={sub.id} className="overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                <div className="w-full lg:w-1/3 bg-gray-50 p-4 border-r">
                  <div className="aspect-square relative rounded-md overflow-hidden bg-gray-200">
                    {sub.media?.[0]?.file_type === 'image' ? (
                      <img src={sub.media[0].file_url} alt="Cover" className="w-full h-full object-cover" />
                    ) : sub.media?.[0]?.file_type === 'video' ? (
                      <video src={sub.media[0].file_url} className="w-full h-full object-cover" controls />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">No Media</div>
                    )}
                  </div>
                  <p className="text-xs text-center mt-2 text-gray-500">Media 1 of {sub.media?.length || 0}</p>
                </div>
                
                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#0B2545]">{sub.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs font-medium">
                          {sub.category.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-gray-500">
                          by {sub.submitter?.name} on {format(new Date(sub.created_at), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>

                    {sub.description && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Notes from employee:</p>
                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md mt-1">{sub.description}</p>
                      </div>
                    )}

                    <div className="space-y-3 pt-4 border-t">
                      <div className="space-y-1">
                        <Label htmlFor={`caption-${sub.id}`}>Instagram Caption <span className="text-red-500">* (for approve)</span></Label>
                        <Textarea 
                          id={`caption-${sub.id}`} 
                          placeholder="Write the Instagram caption here..."
                          value={actionData[sub.id]?.caption || ''}
                          onChange={(e: any) => updateActionData(sub.id, 'caption', e.target.value)}
                          className="min-h-[100px]"
                        />
                      </div>
                      
                      <div className="space-y-1">
                        <Label htmlFor={`reason-${sub.id}`}>Rejection Reason <span className="text-red-500">* (for reject)</span></Label>
                        <Input 
                          id={`reason-${sub.id}`} 
                          placeholder="Why is this being rejected?"
                          value={actionData[sub.id]?.reason || ''}
                          onChange={(e: any) => updateActionData(sub.id, 'reason', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 mt-6 pt-4 border-t">
                    <Button 
                      variant="outline" 
                      className="text-red-600 border-red-200 hover:bg-red-50 flex-1"
                      onClick={() => handleAction(sub.id, 'reject')}
                    >
                      <XCircle className="w-4 h-4 mr-2" /> Reject
                    </Button>
                    <Button 
                      className="bg-green-600 hover:bg-green-700 text-white flex-1"
                      onClick={() => handleAction(sub.id, 'approve')}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" /> Approve & Forward
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
