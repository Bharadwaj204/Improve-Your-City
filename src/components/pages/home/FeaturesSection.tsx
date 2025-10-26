import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FilePenLine, GanttChart, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: <FilePenLine className="h-8 w-8 text-primary" />,
    title: 'Easily Report Issues',
    description: 'Quickly submit a report with a photo, description, and location. It only takes a minute to make your voice heard.',
    imageId: 'feature-report',
  },
  {
    icon: <GanttChart className="h-8 w-8 text-primary" />,
    title: 'Track Real-Time Status',
    description: 'Follow your report\'s journey from "Pending" to "Resolved" with live status updates and notifications.',
    imageId: 'feature-track',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'See Real Impact',
    description: 'Browse a public dashboard of all resolved issues to see the positive changes happening in your city.',
    imageId: 'feature-resolved',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">How It Works</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">A simple, transparent process for civic improvement.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            return (
              <Card key={index} className="overflow-hidden border-white/10 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="items-center text-center p-8">
                  <div className="p-4 bg-primary/10 rounded-full mb-4 ring-2 ring-primary/20">
                    {feature.icon}
                  </div>
                  <CardTitle className='pt-2'>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center px-8 pb-8">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
