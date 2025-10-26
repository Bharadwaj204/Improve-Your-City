import type { Complaint } from '@/types';

export const sampleComplaints: Complaint[] = [
  {
    id: 'complaint-pothole-1',
    userId: 'sample-user-1',
    title: 'Massive Pothole on Elm Street',
    description: 'A deep and dangerous pothole has formed in the middle of Elm Street, right by the intersection with Oak Ave. It has already caused a flat tire for one resident.',
    location: { lat: 40.7128, lng: -74.0060 }, // NYC
    imageUrl: 'https://images.unsplash.com/photo-1542018826-6add65a43588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb3Rob2xlfGVufDB8fHx8MTc2MTMxMTE1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'pothole road',
    status: 'Resolved',
    createdAt: '2023-10-26T10:00:00Z',
    updatedAt: '2023-10-28T14:30:00Z',
    resolutionNotes: 'Road crew dispatched and filled the pothole on 10/28. The surface has been leveled and is now safe for traffic.',
    user: {
      displayName: 'Jane Doe',
      photoURL: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  },
  {
    id: 'complaint-garbage-1',
    userId: 'sample-user-2',
    title: 'Overflowing Bins at City Park',
    description: 'The garbage and recycling bins at the main entrance of City Park have been overflowing for days. It\'s creating a mess and attracting pests.',
    location: { lat: 34.0522, lng: -118.2437 }, // Los Angeles
    imageUrl: 'https://images.unsplash.com/photo-1618375468128-d775313a27a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxvdmVyZmxvd2luZyUyMGdhcmJhZ2V8ZW58MHx8fHwxNzYxMzExMTU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'overflowing garbage',
    status: 'Resolved',
    createdAt: '2023-10-25T09:00:00Z',
    updatedAt: '2023-10-25T16:00:00Z',
    resolutionNotes: 'Sanitation team cleared all overflowing bins and scheduled an additional pickup for the park.',
    user: {
      displayName: 'John Smith',
      photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
  },
  {
    id: 'complaint-streetlight-1',
    userId: 'sample-user-3',
    title: 'Streetlight Out on 5th and Main',
    description: 'The streetlight on the corner of 5th Avenue and Main Street is completely out, making the crosswalk very dark and unsafe at night.',
    location: { lat: 41.8781, lng: -87.6298 }, // Chicago
    imageUrl: 'https://images.unsplash.com/photo-1603953536836-41a3136b668d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxicm9rZW4lMjBzdHJlZXRsaWdodHxlbnwwfHx8fDE3NjEyMjQwMTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'broken streetlight',
    status: 'Resolved',
    createdAt: '2023-10-24T22:00:00Z',
    updatedAt: '2023-10-26T11:00:00Z',
    resolutionNotes: 'Utility crew replaced the bulb and faulty wiring. The light is now operational.',
    user: {
      displayName: 'Maria Garcia',
      photoURL: 'https://randomuser.me/api/portraits/women/56.jpg',
    },
  },
  {
    id: 'complaint-graffiti-1',
    userId: 'sample-user-4',
    title: 'Graffiti on Community Center Wall',
    description: 'A large amount of graffiti was spray-painted on the north wall of the Southside Community Center.',
    location: { lat: 29.7604, lng: -95.3698 }, // Houston
    imageUrl: 'https://images.unsplash.com/photo-1610971590425-9d5a639b9b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxncmFmZml0aSUyMG9uJTIwd2FsbHxlbnwwfHx8fDE3NjEzMTExNTR8MA&ixlib-rb-4.1.0&q=80&w=1080',
    imageHint: 'graffiti wall',
    status: 'Resolved',
    createdAt: '2023-10-23T15:00:00Z',
    updatedAt: '2023-10-25T13:00:00Z',
    resolutionNotes: 'The wall has been power-washed and repainted by the city\'s beautification team.',
    user: {
      displayName: 'Chen Wang',
      photoURL: 'https://randomuser.me/api/portraits/men/52.jpg',
    },
  },
];
