"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { Complaint } from '@/types';
import ComplaintCard from '@/components/ComplaintCard';
import { Skeleton } from "@/components/ui/skeleton";

interface ResolvedComplaintsSectionProps {
  complaints: Complaint[];
  isLoading: boolean;
}

const ResolvedComplaintsSkeleton = () => (
  <div className="flex space-x-8">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex flex-col space-y-3 md:basis-1/2 lg:basis-1/3 p-1 shrink-0 w-full">
          <Skeleton className="h-[224px] w-full rounded-xl" />
          <div className="space-y-4 pt-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        </div>
      ))}
  </div>
)

export default function ResolvedComplaintsSection({ complaints, isLoading }: ResolvedComplaintsSectionProps) {
  return (
    <section id="resolved-complaints" className="py-16 sm:py-24 bg-card/50 border-y border-white/10">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Success Stories</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            See the impact of community action. Here are some of the recent issues resolved.
          </p>
        </div>
        
        {isLoading ? (
          <div className="overflow-hidden">
            <ResolvedComplaintsSkeleton />
          </div>
        ) : complaints.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {complaints.map((complaint) => (
                <CarouselItem key={complaint.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <ComplaintCard complaint={complaint} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-12" />
            <CarouselNext className="mr-12" />
          </Carousel>
        ) : (
          <div className="text-center text-muted-foreground py-16 border-2 border-dashed border-white/10 rounded-xl">
            No resolved complaints to display yet.
          </div>
        )}
      </div>
    </section>
  );
}
