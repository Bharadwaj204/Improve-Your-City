import HeroSection from '@/components/pages/home/HeroSection';
import FeaturesSection from '@/components/pages/home/FeaturesSection';
import ResolvedComplaintsSection from '@/components/pages/home/ResolvedComplaintsSection';
import { getResolvedComplaints } from '@/services/complaint-service';

export default async function Home() {
  const resolvedComplaints = await getResolvedComplaints();

  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <ResolvedComplaintsSection complaints={resolvedComplaints} />
    </div>
  );
}
