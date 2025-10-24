import type { Complaint } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const complaints: Complaint[] = [
  {
    id: 'CMPT-001',
    userId: 'user123',
    title: 'Massive Pothole',
    description: 'A huge pothole at the intersection of Main St and 1st Ave. It has been there for weeks and is a danger to traffic.',
    location: { lat: 40.7128, lng: -74.0060 },
    imageUrl: PlaceHolderImages.find(img => img.id === 'complaint-pothole')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'complaint-pothole')?.imageHint || '',
    status: 'Resolved',
    createdAt: '2023-10-01T10:00:00Z',
    updatedAt: '2023-10-10T14:30:00Z',
    resolutionNotes: 'Pothole filled and road resurfaced by the city maintenance crew on 10/10/2023.',
    user: { displayName: 'John Doe', photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }
  },
  {
    id: 'CMPT-002',
    userId: 'admin456',
    title: 'Overflowing Garbage Bins',
    description: 'The garbage bins in Central Park are overflowing, creating a mess and attracting pests.',
    location: { lat: 40.785091, lng: -73.968285 },
    imageUrl: PlaceHolderImages.find(img => img.id === 'complaint-garbage')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'complaint-garbage')?.imageHint || '',
    status: 'Resolved',
    createdAt: '2023-10-05T12:00:00Z',
    updatedAt: '2023-10-07T09:00:00Z',
    resolutionNotes: 'Sanitation team cleared all bins and surrounding areas.',
    user: { displayName: 'Jane Smith', photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' }
  },
  {
    id: 'CMPT-003',
    userId: 'user123',
    title: 'Broken Streetlight',
    description: 'The streetlight on Elm Street is out, making the area very dark and unsafe at night.',
    location: { lat: 40.7580, lng: -73.9855 },
    imageUrl: PlaceHolderImages.find(img => img.id === 'complaint-streetlight')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'complaint-streetlight')?.imageHint || '',
    status: 'In Progress',
    createdAt: '2023-10-15T19:00:00Z',
    updatedAt: '2023-10-16T11:00:00Z',
    user: { displayName: 'John Doe', photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }
  },
  {
    id: 'CMPT-004',
    userId: 'user789',
    title: 'Graffiti on Public Library',
    description: 'There is extensive graffiti on the west wall of the public library.',
    location: { lat: 40.7527, lng: -73.9772 },
    imageUrl: PlaceHolderImages.find(img => img.id === 'complaint-graffiti')?.imageUrl || '',
    imageHint: PlaceHolderImages.find(img => img.id === 'complaint-graffiti')?.imageHint || '',
    status: 'Pending',
    createdAt: '2023-10-18T08:30:00Z',
    updatedAt: '2023-10-18T08:30:00Z',
    user: { displayName: 'Emily White', photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' }
  },
  {
    id: 'CMPT-005',
    userId: 'admin456',
    title: 'Damaged Park Bench',
    description: 'A bench near the playground in Washington Square Park is broken and has sharp edges.',
    location: { lat: 40.7308, lng: -73.9973 },
    imageUrl: 'https://picsum.photos/seed/9/400/300',
    imageHint: 'broken bench',
    status: 'In Progress',
    createdAt: '2023-10-20T14:00:00Z',
    updatedAt: '2023-10-21T10:00:00Z',
    user: { displayName: 'Jane Smith', photoURL: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' }
  },
];

// Mock database latency
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function findComplaintById(id: string): Promise<Complaint | undefined> {
  await delay(500);
  console.log(`Searching for complaint with ID: ${id}`);
  const complaint = complaints.find(c => c.id === id);
  console.log(`Found complaint:`, complaint);
  return complaint;
}

export async function getComplaintsByUserId(userId: string): Promise<Complaint[]> {
  await delay(500);
  return complaints.filter(c => c.userId === userId);
}

export async function getAllComplaints(): Promise<Complaint[]> {
  await delay(500);
  return [...complaints].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getResolvedComplaints(): Promise<Complaint[]> {
  await delay(500);
  return complaints.filter(c => c.status === 'Resolved');
}

export async function addComplaint(complaintData: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<Complaint> {
  await delay(1000);
  const newComplaint: Complaint = {
    ...complaintData,
    id: `CMPT-${String(complaints.length + 1).padStart(3, '0')}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'Pending',
  };
  complaints.unshift(newComplaint);
  return newComplaint;
}

export async function updateComplaintStatus(id: string, status: Complaint['status'], resolutionNotes?: string): Promise<Complaint | undefined> {
    await delay(700);
    const complaintIndex = complaints.findIndex(c => c.id === id);
    if (complaintIndex !== -1) {
        complaints[complaintIndex].status = status;
        complaints[complaintIndex].updatedAt = new Date().toISOString();
        if (resolutionNotes) {
            complaints[complaintIndex].resolutionNotes = resolutionNotes;
        }
        return complaints[complaintIndex];
    }
    return undefined;
}
