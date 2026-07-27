'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { CheckCircle2, XCircle, Camera } from 'lucide-react';

export default function ApprovalQueuePage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [actionData, setActionData] = useState<{ [key: string]: { reason: string } }>({});
  const [loading, setLoading] = useState(false);

  const fetchQueue = () => {
    fetch('/api/submissions?status=PENDING_KETUA')
      .then(r => r.json())
      .then(d => setSubmissions(d.submissions || []));
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    const data = actionData[id] || { reason: '' };
    
    if (action === 'reject' && !data.reason) {
      toast.error('Reason is required for rejection');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...data }),
      });

      if (res.ok) {
        toast.success(action === 'approve' ? 'Published successfully & points distributed' : 'Submission rejected');
        fetchQueue();
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Action failed');
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const updateActionData = (id: string, field: 'reason', value: string) => {
    setActionData(prev => ({
      ...prev,
      [id]: { ...(prev[id] || { reason: '' }), [field]: value }
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">Final Approval Queue</h1>
        <p className="text-gray-500 text-sm mt-1">Approve content to publish to Instagram and distribute points to team members.</p>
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
                          Reviewed by {sub.reviewer?.name}
                        </span>
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                      <p className="text-sm font-semibold text-blue-900 mb-2 flex items-center">
                        <Camera className="w-4 h-4 mr-2" />
                        Instagram Caption
                      </p>
                      <p className="text-sm text-blue-800 whitespace-pre-wrap">{sub.caption}</p>
                    </div>

                    <div className="border rounded-lg p-4">
                      <p className="text-sm font-semibold text-gray-900 mb-3">Point Distribution Preview</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        {sub.contributions?.map((c: any) => (
                          <div key={c.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                            <span className="text-gray-600 truncate mr-2">{c.user.name}</span>
                            <span className="font-bold text-green-600 shrink-0">+{c.points} ({c.category.replace('_', ' ')})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t">
                      <div className="space-y-1">
                        <Label htmlFor={`reason-${sub.id}`}>Rejection Reason <span className="text-red-500">* (only if rejecting)</span></Label>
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
                      disabled={loading}
                    >
                      <XCircle className="w-4 h-4 mr-2" /> Reject & Return
                    </Button>
                    <Button 
                      className="bg-[#0B2545] hover:bg-[#0E2A47] text-white flex-1"
                      onClick={() => handleAction(sub.id, 'approve')}
                      disabled={loading}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" /> Approve & Publish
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
