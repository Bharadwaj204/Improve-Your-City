"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { updateComplaintStatus } from '@/services/complaint-service';
import type { Complaint } from '@/types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { collection, query, orderBy } from 'firebase/firestore';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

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

type StatusUpdateInfo = {
  id: string;
  status: Complaint['status'];
};

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [statusUpdateInfo, setStatusUpdateInfo] = useState<StatusUpdateInfo | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const complaintsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'public_complaints'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: complaints, isLoading: complaintsLoading } = useCollection<Complaint>(complaintsQuery);

  useEffect(() => {
    if (!isUserLoading) {
      if (!user) {
        router.push('/login');
      } else {
        user.getIdTokenResult().then(idTokenResult => {
          const isAdminClaim = !!idTokenResult.claims.admin;
          setIsAdmin(isAdminClaim);
          if (!isAdminClaim) {
            toast({ variant: 'destructive', title: 'Access Denied', description: 'You do not have permission to view this page.' });
            router.push('/dashboard');
          }
        });
      }
    }
  }, [user, isUserLoading, router, toast]);

  const promptForResolutionNotes = (id: string, status: Complaint['status']) => {
    setStatusUpdateInfo({ id, status });
    if (status === 'Resolved') {
      setIsDialogOpen(true);
    } else {
      handleStatusUpdate(id, status);
    }
  };

  const handleStatusUpdate = async (id: string, status: Complaint['status'], notes?: string) => {
    setUpdatingId(id);
    setIsDialogOpen(false);
    try {
      if (!firestore) throw new Error("Firestore not initialized");
      await updateComplaintStatus(firestore, id, status, notes);
      toast({ title: 'Success', description: `Complaint ${id.substring(0,8)}... status updated to ${status}.` });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";
      toast({ variant: 'destructive', title: 'Error', description: `Failed to update status. ${errorMessage}` });
    } finally {
      setUpdatingId(null);
      setResolutionNotes('');
      setStatusUpdateInfo(null);
    }
  };
  
  const handleDialogSubmit = () => {
    if (statusUpdateInfo) {
      handleStatusUpdate(statusUpdateInfo.id, statusUpdateInfo.status, resolutionNotes);
    }
  };

  if (isUserLoading || !isAdmin) {
    return <div className="container py-12"><AdminSkeleton/></div>;
  }

  return (
    <>
      <div className="container py-8 md:py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Admin Dashboard</h1>

        {complaintsLoading ? <AdminSkeleton /> : (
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
                {complaints?.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell className="font-medium">{complaint.id.substring(0,8)}</TableCell>
                    <TableCell>{complaint.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={statusColors[complaint.status]}>
                        {complaint.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{complaint.createdAt ? format(new Date(complaint.createdAt), 'PPp') : 'N/A'}</TableCell>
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
                            <DropdownMenuItem onClick={() => promptForResolutionNotes(complaint.id, 'Pending')}>Set as Pending</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => promptForResolutionNotes(complaint.id, 'In Progress')}>Set as In Progress</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => promptForResolutionNotes(complaint.id, 'Resolved')}>Set as Resolved</DropdownMenuItem>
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

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Add Resolution Notes</AlertDialogTitle>
            <AlertDialogDescription>
              Please provide notes for resolving this complaint before marking it as 'Resolved'.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid gap-4 py-4">
              <Label htmlFor="resolution-notes">Resolution Notes</Label>
              <Textarea
                id="resolution-notes"
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                placeholder="e.g., Pothole filled and road surface leveled."
                className="min-h-[100px]"
              />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setResolutionNotes('')}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDialogSubmit}>Save and Resolve</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
