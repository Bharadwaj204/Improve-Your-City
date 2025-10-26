"use client"
import HeroSection from '@/components/pages/home/HeroSection';
import FeaturesSection from '@/components/pages/home/FeaturesSection';
import ResolvedComplaintsSection from '@/components/pages/home/ResolvedComplaintsSection';
import { getResolvedComplaints } from '@/services/complaint-service';
import { useFirestore } from '@/firebase';
import { useEffect, useState } from 'react';
import type { Complaint } from '@/types';
import { sampleComplaints } from '@/lib/sample-data';

export default function Home() {
  const firestore = useFirestore();
  const [resolvedComplaints, setResolvedComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (firestore) {
      getResolvedComplaints(firestore).then(complaints => {
        // If there are no complaints from the database, use sample data for demo purposes.
        if(complaints.length === 0) {
          setResolvedComplaints(sampleComplaints.filter(c => c.status === 'Resolved'));
        } else {
          setResolvedComplaints(complaints);
        }
        setLoading(false);
      });
    } else {
        // Fallback to sample data if firestore is not available
        setResolvedComplaints(sampleComplaints.filter(c => c.status === 'Resolved'));
        setLoading(false);
    }
  }, [firestore]);


  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <ResolvedComplaintsSection complaints={resolvedComplaints} isLoading={loading} />
    </div>
  );
}
