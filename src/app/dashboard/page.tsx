"use client";

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Complaint } from '@/types';
import ComplaintCard from '@/components/ComplaintCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { collection, query, orderBy } from 'firebase/firestore';

const DashboardSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex flex-col space-y-3">
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);


export default function DashboardPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  // Fetch all complaints and filter on the client
  const complaintsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'public_complaints'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: allComplaints, isLoading: complaintsLoading } = useCollection<Complaint>(complaintsQuery);

  const userComplaints = useMemo(() => {
    if (!allComplaints || !user) return [];
    return allComplaints.filter(complaint => complaint.userId === user.uid);
  }, [allComplaints, user]);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const loading = complaintsLoading || isUserLoading;

  if (isUserLoading || !user) {
    return (
      <div className="container py-12">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">My Reports</h1>
            <p className="text-muted-foreground">Here are all the issues you've reported.</p>
        </div>
        <Button onClick={() => router.push('/report-issue')}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Report New Issue
        </Button>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : userComplaints && userComplaints.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {userComplaints.map(complaint => (
            <ComplaintCard key={complaint.id} complaint={complaint} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No reports yet</h3>
          <p className="text-muted-foreground mt-2">Ready to make a difference? Report your first issue!</p>
          <Button className="mt-4" onClick={() => router.push('/report-issue')}>
            Report an Issue
          </Button>
        </div>
      )}
    </div>
  );
}
