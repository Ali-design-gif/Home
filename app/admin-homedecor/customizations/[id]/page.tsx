'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function CustomizationDetail() {
  const params = useParams() as { id: string };
  const id = params.id;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const router = useRouter();

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/customizations/${id}`);
      if (res.ok) {
        const d = await res.json();
        setData(d);
        setStatus(d.status || '');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const handleUpdate = async () => {
    try {
      const res = await fetch(`/api/admin/customizations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchData();
        alert('Updated');
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!data) return <div className="p-8 text-center">Not found</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif mb-1">
          Request {data.requestNumber}
        </h1>
        <p className="text-neutral-500">Customization details</p>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800">
          <CardTitle className="text-lg font-medium">Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="font-medium">Product: {data.product?.name || '—'}</p>
          <p className="text-sm text-neutral-500">
            User: {data.user?.firstName} {data.user?.lastName} (
            {data.user?.email})
          </p>
        </CardContent>
      </Card>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800">
          <CardTitle className="text-lg font-medium">Manage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="bg-neutral-800 border-neutral-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-neutral-800 border-neutral-700">
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewing">Reviewing</SelectItem>
                  <SelectItem value="quoted">Quoted</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="in_production">In Production</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Estimated Price</Label>
              <Input
                type="number"
                defaultValue={data.estimatedPrice ?? 0}
                onChange={() => {}}
                className="bg-neutral-800 border-neutral-700"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleUpdate}>Save</Button>
              <Button
                variant="outline"
                onClick={() => router.push('/admin-homedecor/customizations')}
              >
                Back
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
