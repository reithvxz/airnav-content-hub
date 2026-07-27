'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function MembersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', nik: '', jabatan: '', jabatan_tim: '', role: 'employee', password: 'employee123'
  });

  const fetchUsers = () => {
    fetch('/api/users')
      .then(r => r.json())
      .then(d => setUsers(d.users || []));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // In a real app we would have a POST /api/users endpoint.
      // Since it's not fully requested, I will simulate it here.
      toast.success('Member added successfully (Mock)');
      setFormData({ name: '', nik: '', jabatan: '', jabatan_tim: '', role: 'employee', password: 'employee123' });
      // fetchUsers();
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2545]">Team Members</h1>
        <p className="text-gray-500 text-sm mt-1">Manage team members and roles.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Add New Member</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input required value={formData.name} onChange={(e: any) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>NIK</Label>
                <Input required value={formData.nik} onChange={(e: any) => setFormData({...formData, nik: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Job Title (Jabatan)</Label>
                <Input required value={formData.jabatan} onChange={(e: any) => setFormData({...formData, jabatan: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>Team Role (Jabatan Tim)</Label>
                <Input required value={formData.jabatan_tim} onChange={(e: any) => setFormData({...formData, jabatan_tim: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label>System Role</Label>
                <Select value={formData.role} onValueChange={(v: any) => setFormData({...formData, role: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="sekretaris">Sekretaris</SelectItem>
                    <SelectItem value="ketua">Ketua</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Default Password</Label>
                <Input required value={formData.password} onChange={(e: any) => setFormData({...formData, password: e.target.value})} />
              </div>
              <Button type="submit" className="w-full bg-[#0B2545] text-white" disabled={loading}>
                Add Member
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Member List</CardTitle>
            <CardDescription>All active members in the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">NIK</th>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium">Team Position</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-[#0B2545]">{u.name}</td>
                      <td className="px-4 py-3 text-gray-500">{u.nik}</td>
                      <td className="px-4 py-3 capitalize">
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{u.role}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{u.jabatan_tim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
