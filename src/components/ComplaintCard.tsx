import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Complaint } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


const statusColors: { [key in Complaint['status']]: string } = {
  Pending: "bg-yellow-500",
  "In Progress": "bg-blue-500",
  Resolved: "bg-green-500",
};

export default function ComplaintCard({ complaint }: { complaint: Complaint }) {
  const updatedAt = complaint.updatedAt ? new Date(complaint.updatedAt) : new Date();

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardHeader className='pb-3'>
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
        <CardTitle className="text-xl line-clamp-2">{complaint.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow pb-4">
        <p className="text-muted-foreground line-clamp-3">{complaint.description}</p>
        {complaint.status === 'Resolved' && complaint.resolutionNotes && (
          <div className="mt-4 p-3 bg-green-50 rounded-md border-l-4 border-green-500">
            <p className="text-sm font-semibold text-green-800">Resolution:</p>
            <p className="text-sm text-green-700 line-clamp-2">{complaint.resolutionNotes}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground justify-between items-center">
         <div className='flex items-center gap-2'>
            <Avatar className="h-6 w-6">
              <AvatarImage src={complaint.user?.photoURL ?? ''} />
              <AvatarFallback>
                <UserIcon className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <span className='font-medium'>{complaint.user?.displayName ?? 'Anonymous'}</span>
        </div>
        <p>
          {formatDistanceToNow(updatedAt, { addSuffix: true })}
        </p>
      </CardFooter>
    </Card>
  );
}
