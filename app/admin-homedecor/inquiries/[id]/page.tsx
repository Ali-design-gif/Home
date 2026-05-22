'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function InquiryDetail() {
  const params = useParams() as { id: string };
  const id = params.id;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const router = useRouter();

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/admin/inquiries/${id}`);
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
      const res = await fetch(`/api/admin/inquiries/${id}`, {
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
          Inquiry {data.inquiryNumber}
        </h1>
        <p className="text-neutral-500">Details and management</p>
      </div>

      <Card className="bg-neutral-900 border-neutral-800">
        <CardHeader className="border-b border-neutral-800">
          <CardTitle className="text-lg font-medium">Info</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-neutral-400">Contact</p>
              <p className="font-medium">
                {data.contactInfo?.name} — {data.contactInfo?.email}
              </p>
              <p className="text-sm text-neutral-500">
                Phone: {data.contactInfo?.phone}
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral-400">Shipping</p>
              <p className="font-medium">{data.shippingAddress?.street}</p>
              <p className="text-sm text-neutral-500">
                {data.shippingAddress?.city}, {data.shippingAddress?.country}
              </p>
            </div>
          </div>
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
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="quoted">Quoted</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Quoted Price</Label>
              <Input
                type="number"
                defaultValue={data.quotedPrice ?? 0}
                onChange={(e) => {
                  /* optional */
                }}
                className="bg-neutral-800 border-neutral-700"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleUpdate}>Save</Button>
              <Button
                variant="outline"
                onClick={() => router.push('/admin-homedecor/inquiries')}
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
