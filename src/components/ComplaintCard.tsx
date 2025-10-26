import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Complaint } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


const statusColors: { [key in Complaint['status']]: string } = {
    Pending: "border-yellow-400/50 text-yellow-300 bg-yellow-400/10",
    "In Progress": "border-blue-400/50 text-blue-300 bg-blue-400/10",
    Resolved: "border-green-400/50 text-green-300 bg-green-400/10",
};

export default function ComplaintCard({ complaint }: { complaint: Complaint }) {
  const updatedAt = complaint.updatedAt ? new Date(complaint.updatedAt) : new Date();

  return (
    <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm border-white/10 rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300">
      <CardHeader className='p-0'>
        <div className="relative h-56 w-full">
          <Image
            src={complaint.imageUrl}
            alt={complaint.title}
            data-ai-hint={complaint.imageHint}
            fill
            className="object-cover"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
           <Badge
              className={`absolute top-3 right-3 text-xs font-bold uppercase tracking-wider border ${statusColors[complaint.status]}`}
            >
              {complaint.status}
            </Badge>
            <div className="absolute bottom-0 p-4">
                <CardTitle className="text-xl text-white line-clamp-2">{complaint.title}</CardTitle>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <p className="text-muted-foreground line-clamp-3 text-sm">{complaint.description}</p>
        {complaint.status === 'Resolved' && complaint.resolutionNotes && (
          <div className="mt-4 p-3 bg-green-900/40 rounded-lg border border-green-400/30">
            <p className="text-sm font-semibold text-green-300">Resolution:</p>
            <p className="text-sm text-green-400/80 line-clamp-2">{complaint.resolutionNotes}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs text-muted-foreground justify-between items-center px-4 pb-4">
         <div className='flex items-center gap-2'>
            <Avatar className="h-7 w-7 border-2 border-primary/50">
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
