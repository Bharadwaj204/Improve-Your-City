"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { Complaint } from '@/types';
import ComplaintCard from '@/components/ComplaintCard';

interface ResolvedComplaintsSectionProps {
  complaints: Complaint[];
}

export default function ResolvedComplaintsSection({ complaints }: ResolvedComplaintsSectionProps) {
  return (
    <section id="resolved-complaints" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Success Stories</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            See the impact of community action. Here are some of the recent issues resolved.
          </p>
        </div>
        
        {complaints.length > 0 ? (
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
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        ) : (
          <div className="text-center text-muted-foreground">
            No resolved complaints to display yet.
          </div>
        )}
      </div>
    </section>
  );
}
