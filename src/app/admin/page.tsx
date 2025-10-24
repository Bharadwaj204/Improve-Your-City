"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { getAllComplaints, updateComplaintStatus } from '@/services/complaint-service';
import type { Complaint } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

const statusVariants: { [key in Complaint['status']]: "default" | "secondary" | "destructive" | "outline" } = {
  Pending: "secondary",
  "In Progress": "default",
  Resolved: "outline",
};

const statusColors: { [key in Complaint['status']]: string } = {
  Pending: "border-yellow-500/50 text-yellow-600 bg-yellow-500/10",
  "In Progress": "border-blue-500/50 text-blue-600 bg-blue-500/10",
  Resolved: "border-green-500/50 text-green-600 bg-green-500/10",
};


const AdminSkeleton = () => (
    <div className="space-y-4">
        <div className="flex justify-between">
            <Skeleton className="h-10 w-64" />
        </div>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        {[...Array(5)].map((_, i) => <TableHead key={i}><Skeleton className="h-5 w-full" /></TableHead>)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {[...Array(5)].map((_, i) => (
                        <TableRow key={i}>
                             {[...Array(5)].map((_, j) => <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>)}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    </div>
)


export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/login');
      } else if (user.role !== 'admin') {
        toast({ variant: 'destructive', title: 'Access Denied', description: 'You do not have permission to view this page.' });
        router.push('/dashboard');
      }
    }
  }, [user, authLoading, router, toast]);

  useEffect(() => {
    if (user?.role === 'admin') {
      setLoading(true);
      getAllComplaints()
        .then(setComplaints)
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleStatusUpdate = async (id: string, status: Complaint['status']) => {
    setUpdatingId(id);
    try {
      const updatedComplaint = await updateComplaintStatus(id, status);
      if (updatedComplaint) {
        setComplaints(prev => prev.map(c => c.id === id ? updatedComplaint : c));
        toast({ title: 'Success', description: `Complaint ${id} status updated to ${status}.` });
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to update status.' });
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading || user?.role !== 'admin') {
    return <div className="container py-12"><AdminSkeleton/></div>;
  }

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Admin Dashboard</h1>

      {loading ? <AdminSkeleton /> : (
        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reported On</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">{complaint.id}</TableCell>
                  <TableCell>{complaint.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusColors[complaint.status]}>
                      {complaint.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{format(new Date(complaint.createdAt), 'PPp')}</TableCell>
                  <TableCell className="text-right">
                    {updatingId === complaint.id ? (
                      <Loader2 className="h-4 w-4 animate-spin ml-auto" />
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, 'Pending')}>Set as Pending</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, 'In Progress')}>Set as In Progress</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, 'Resolved')}>Set as Resolved</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
