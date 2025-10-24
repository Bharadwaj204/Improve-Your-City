export type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: 'user' | 'admin';
};

export type Complaint = {
  id: string;
  userId: string;
  title: string;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  imageUrl: string;
  imageHint: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
  createdAt: string;
  updatedAt: string;
  resolutionNotes?: string;
  user?: {
    displayName: string | null;
    photoURL: string | null;
  }
};
