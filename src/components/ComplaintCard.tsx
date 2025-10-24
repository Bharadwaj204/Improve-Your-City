import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Complaint } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { MapPin } from 'lucide-react';

interface ComplaintCardProps {
  complaint: Complaint;
}

const statusColors: { [key in Complaint['status']]: string } = {
  Pending: "bg-yellow-500",
  "In Progress": "bg-blue-500",
  Resolved: "bg-green-500",
};

const statusVariants: { [key in Complaint['status']]: "default" | "secondary" | "destructive" | "outline" } = {
  Pending: "secondary",
  "In Progress": "default",
  Resolved: "outline",
}

export default function ComplaintCard({ complaint }: ComplaintCardProps) {
  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="relative h-48 w-full mb-4">
          <Image
            src={complaint.imageUrl}
            alt={complaint.title}
            data-ai-hint={complaint.imageHint}
            fill
            className="rounded-md object-cover"
          />
           <Badge 
              className={`absolute top-2 right-2 border-none ${complaint.status === 'Resolved' ? 'bg-green-600 text-white' : complaint.status === 'In Progress' ? 'bg-primary text-primary-foreground' : 'bg-amber-500 text-white'}`}
            >
              {complaint.status}
            </Badge>
        </div>
        <CardTitle className="text-xl">{complaint.title}</CardTitle>
        <CardDescription className="flex items-center text-sm">
          <MapPin className="h-4 w-4 mr-1" />
          Location Reported
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground line-clamp-3">{complaint.description}</p>
        {complaint.status === 'Resolved' && complaint.resolutionNotes && (
          <div className="mt-4 p-3 bg-green-50 rounded-md border-l-4 border-green-500">
            <p className="text-sm font-semibold text-green-800">Resolution:</p>
            <p className="text-sm text-green-700 line-clamp-2">{complaint.resolutionNotes}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground">
        <p>
          Last updated {formatDistanceToNow(new Date(complaint.updatedAt), { addSuffix: true })}
        </p>
      </CardFooter>
    </Card>
  );
}
