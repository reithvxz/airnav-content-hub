'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { toast } from 'sonner';
import { Upload, X, Loader2, Check, UserPlus, Image as ImageIcon, Video, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  { value: 'DAILY_NEWS', label: 'Daily News' },
  { value: 'UCAPAN', label: 'Ucapan' },
  { value: 'AVIQU', label: 'Aviqu' },
  { value: 'NAVIMAN', label: 'Naviman' },
  { value: 'KEGIATAN_EKSTERNAL', label: 'Kegiatan Eksternal' },
  { value: 'LAINNYA', label: 'Lainnya' },
];

const CONTRIBUTION_TYPES = [
  { id: 'DIRECTOR', label: 'Director / PIC Konten', points: 20 },
  { id: 'VIDEOGRAPHER', label: 'Videographer / Fotografer', points: 20 },
  { id: 'EDITOR', label: 'Editor', points: 30 },
  { id: 'PERWAKILAN', label: 'Perwakilan Eksternal', points: 20 },
  { id: 'DESIGN_TEMPLATE', label: 'Design Template', points: 20 },
  { id: 'DESIGN_GAMBAR', label: 'Design Gambar', points: 10 },
];

export default function NewSubmissionPage() {
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState<{url: string, type: string}[]>([]);
  const [contributions, setContributions] = useState<Record<string, string[]>>({});
  const [activeDialog, setActiveDialog] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(d => {
        setUsers(d.users.filter((u: any) => u.role === 'employee'));
      });
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (media.length + files.length > 10) {
      toast.error('Maksimal 10 file media (Carousel)');
      return;
    }

    setUploading(true);
    const newMedia = [...media];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        
        if (data.url) {
          newMedia.push({
            url: data.url,
            type: file.type.startsWith('image/') ? 'image' : 'video'
          });
        }
      } catch (err) {
        toast.error('Gagal mengunggah ' + file.name);
      }
    }

    setMedia(newMedia);
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !category || media.length === 0) {
      toast.error('Lengkapi semua data dan unggah minimal 1 media');
      return;
    }

    setLoading(true);

    const contributionArray = [];
    for (const [catId, userIds] of Object.entries(contributions)) {
      const typeDef = CONTRIBUTION_TYPES.find(c => c.id === catId);
      for (const userId of userIds) {
        contributionArray.push({
          category: catId,
          userId: userId,
          points: typeDef?.points || 0
        });
      }
    }

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          description,
          media,
          contributions: contributionArray
        })
      });

      if (res.ok) {
        toast.success('Konten berhasil diajukan!');
        router.push('/employee');
      } else {
        const data = await res.json();
        toast.error(data.error || 'Gagal mengajukan konten');
      }
    } catch (err) {
      toast.error('Terjadi kesalahan yang tidak terduga');
    } finally {
      setLoading(false);
    }
  };

  const handleContributorToggle = (categoryId: string, userId: string) => {
    setContributions(prev => {
      const current = prev[categoryId] || [];
      if (current.includes(userId)) {
        return { ...prev, [categoryId]: current.filter(id => id !== userId) };
      } else {
        return { ...prev, [categoryId]: [...current, userId] };
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <div className="bg-gradient-to-br from-[#0B2545] to-[#134074] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            Unggah Konten Baru <Sparkles className="w-6 h-6 text-yellow-300" />
          </h1>
          <p className="text-blue-100 mt-2 max-w-lg">Lengkapi detail konten dan tentukan siapa saja anggota tim yang terlibat di dalam proses produksi.</p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <Card className="rounded-2xl shadow-sm border-gray-100 overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
            <CardTitle className="text-lg text-[#0B2545]">Informasi Dasar</CardTitle>
            <CardDescription>Detail utama dari konten yang akan diterbitkan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="font-semibold text-gray-700">Judul Konten <span className="text-red-500">*</span></Label>
              <Input id="title" value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} required placeholder="Misal: Hari Penerbangan Nasional 2026" className="rounded-xl bg-gray-50/50 border-gray-200 focus-visible:ring-[#134074]" />
            </div>

            <div className="space-y-2">
              <Label className="font-semibold text-gray-700">Kategori <span className="text-red-500">*</span></Label>
              <Select value={category} onValueChange={(val: any) => setCategory(val || '')} required>
                <SelectTrigger className="rounded-xl bg-gray-50/50 border-gray-200">
                  <SelectValue placeholder="Pilih kategori konten" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {CATEGORIES.map(c => (
                    <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="font-semibold text-gray-700">Deskripsi / Catatan <span className="text-gray-400 font-normal">(Opsional)</span></Label>
              <Textarea 
                id="description" 
                value={description} 
                onChange={(e: any) => setDescription(e.target.value)}
                placeholder="Tambahkan catatan khusus untuk tim Sekretaris..."
                className="h-28 rounded-xl bg-gray-50/50 border-gray-200 resize-none focus-visible:ring-[#134074]"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-gray-100 overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
            <CardTitle className="text-lg text-[#0B2545]">Unggah Media <span className="text-red-500">*</span></CardTitle>
            <CardDescription>Pilih hingga 10 gambar/video untuk format Instagram Carousel.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4">
              {media.map((m, idx) => (
                <div key={idx} className="relative w-32 h-32 rounded-xl overflow-hidden shadow-sm border border-gray-200 bg-white group">
                  {m.type === 'image' ? (
                    <img src={m.url} alt="preview" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
                  ) : (
                    <video src={m.url} className="w-full h-full object-cover" />
                  )}
                  <button
                    type="button"
                    onClick={() => setMedia(media.filter((_, i) => i !== idx))}
                    className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                  >
                    <X size={14} />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded-md flex items-center gap-1">
                    {m.type === 'image' ? <ImageIcon size={10} /> : <Video size={10} />}
                    {idx + 1}
                  </div>
                </div>
              ))}
              
              {media.length < 10 && (
                <label className="w-32 h-32 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 hover:border-[#134074] transition-all group bg-white">
                  {uploading ? (
                    <Loader2 className="h-6 w-6 text-[#134074] animate-spin" />
                  ) : (
                    <>
                      <div className="bg-gray-100 p-3 rounded-full mb-2 group-hover:bg-[#134074]/10 transition-colors">
                        <Upload className="h-5 w-5 text-gray-500 group-hover:text-[#134074]" />
                      </div>
                      <span className="text-xs text-gray-500 font-medium group-hover:text-[#134074]">Tambah File</span>
                    </>
                  )}
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*,video/*" 
                    className="hidden" 
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />
                </label>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-gray-100 overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
            <CardTitle className="text-lg text-[#0B2545]">Tim Produksi</CardTitle>
            <CardDescription>Pilih pegawai yang terlibat dalam peran masing-masing.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONTRIBUTION_TYPES.map(type => {
                const selectedUsers = users.filter(u => (contributions[type.id] || []).includes(u.id));
                
                return (
                  <div key={type.id} className="border border-gray-100 rounded-2xl p-4 bg-white shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-800 text-sm">{type.label}</h4>
                      </div>
                      {selectedUsers.length > 0 ? (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {selectedUsers.map(u => (
                            <div key={u.id} className="bg-[#134074]/5 border border-[#134074]/10 text-[#134074] text-xs font-medium px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#134074]"></span>
                              {u.name}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 mb-4 italic">Belum ada yang dipilih</p>
                      )}
                    </div>

                    <Dialog open={activeDialog === type.id} onOpenChange={(open) => setActiveDialog(open ? type.id : null)}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="w-full rounded-xl border-dashed border-gray-300 hover:border-[#134074] hover:text-[#134074] transition-colors h-9">
                          <UserPlus className="w-4 h-4 mr-2" />
                          Pilih Anggota
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px] rounded-3xl p-0 overflow-hidden gap-0 border-none shadow-2xl">
                        <DialogHeader className="p-6 bg-[#0B2545] text-white">
                          <DialogTitle className="text-xl">Pilih {type.label}</DialogTitle>
                          <p className="text-blue-100 text-sm mt-1">Cari dan pilih anggota tim yang bertugas.</p>
                        </DialogHeader>
                        <Command className="rounded-none">
                          <CommandInput placeholder="Cari nama pegawai..." className="border-none focus:ring-0 h-14" />
                          <CommandList className="max-h-[300px]">
                            <CommandEmpty className="py-6 text-center text-sm text-gray-500">Pegawai tidak ditemukan.</CommandEmpty>
                            <CommandGroup className="p-2">
                              {users.map(user => {
                                const isSelected = (contributions[type.id] || []).includes(user.id);
                                return (
                                  <CommandItem
                                    key={user.id}
                                    value={user.name}
                                    onSelect={() => handleContributorToggle(type.id, user.id)}
                                    className="rounded-xl flex items-center justify-between cursor-pointer py-3 px-4 mb-1 aria-selected:bg-blue-50"
                                  >
                                    <div className="flex flex-col">
                                      <span className="font-medium text-gray-900">{user.name}</span>
                                      <span className="text-xs text-gray-500">{user.jabatan}</span>
                                    </div>
                                    {isSelected && (
                                      <div className="bg-[#134074] text-white p-1 rounded-full">
                                        <Check className="h-3 w-3" />
                                      </div>
                                    )}
                                  </CommandItem>
                                );
                              })}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                          <Button onClick={() => setActiveDialog(null)} className="rounded-xl bg-[#0B2545] hover:bg-[#134074] text-white px-6">
                            Selesai
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="ghost" onClick={() => router.back()} className="rounded-xl px-6">Batal</Button>
          <Button type="submit" className="rounded-xl px-8 bg-gradient-to-r from-[#0B2545] to-[#134074] text-white hover:opacity-90 shadow-md transition-opacity" disabled={loading || uploading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Kirim Konten
          </Button>
        </div>
      </form>
    </div>
  );
}
