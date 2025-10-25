"use client"
import HeroSection from '@/components/pages/home/HeroSection';
import FeaturesSection from '@/components/pages/home/FeaturesSection';
import ResolvedComplaintsSection from '@/components/pages/home/ResolvedComplaintsSection';
import { getResolvedComplaints } from '@/services/complaint-service';
import { useFirestore } from '@/firebase';
import { useEffect, useState } from 'react';
import type { Complaint } from '@/types';

export default function Home() {
  const firestore = useFirestore();
  const [resolvedComplaints, setResolvedComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (firestore) {
      getResolvedComplaints(firestore).then(complaints => {
        setResolvedComplaints(complaints);
        setLoading(false);
      });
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
