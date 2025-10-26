import type { Complaint, NewComplaint } from '@/types';
import { 
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  getDoc,
  Timestamp,
  Firestore,
  orderBy,
} from 'firebase/firestore';

export async function findComplaintById(firestore: Firestore, id: string): Promise<Complaint | undefined> {
  const docRef = doc(firestore, 'public_complaints', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    return { 
      ...data,
      id: docSnap.id,
      createdAt: (data.createdAt as Timestamp).toDate().toISOString(),
      updatedAt: (data.updatedAt as Timestamp).toDate().toISOString(),
    } as Complaint;
  }
  return undefined;
}

export async function addComplaint(firestore: Firestore, complaintData: NewComplaint): Promise<string> {
  if (!firestore) {
    throw new Error("Firestore is not initialized");
  }
  const newComplaint = {
    ...complaintData,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
    status: 'Pending' as const,
  };
  const docRef = await addDoc(collection(firestore, 'public_complaints'), newComplaint);
  return docRef.id;
}


export async function updateComplaintStatus(firestore: Firestore, id: string, status: Complaint['status'], resolutionNotes?: string) {
    if (!firestore) {
      throw new Error("Firestore is not initialized");
    }
    const docRef = doc(firestore, 'public_complaints', id);
    const updateData: any = {
        status,
        updatedAt: Timestamp.now(),
    };
    if (status === 'Resolved' && resolutionNotes) {
        updateData.resolutionNotes = resolutionNotes;
    }
    await updateDoc(docRef, updateData);
}

export async function getResolvedComplaints(firestore: Firestore): Promise<Complaint[]> {
  // Query only by createdAt to avoid needing a composite index. Filtering is done client-side.
  const q = query(collection(firestore, 'public_complaints'), orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  const complaints: Complaint[] = [];
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    // Client-side filtering
    if (data.status === 'Resolved') {
      complaints.push({
        ...data,
        id: doc.id,
        createdAt: (data.createdAt as Timestamp).toDate().toISOString(),
        updatedAt: (data.updatedAt as Timestamp).toDate().toISOString(),
      } as Complaint);
    }
  });
  return complaints;
}

export async function getAllComplaints(firestore: Firestore): Promise<Complaint[]> {
    const q = query(collection(firestore, 'public_complaints'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const complaints: Complaint[] = [];
    querySnapshot.forEach(doc => {
        const data = doc.data();
        complaints.push({
            ...data,
            id: doc.id,
            createdAt: (data.createdAt as Timestamp).toDate().toISOString(),
            updatedAt: (data.updatedAt as Timestamp).toDate().toISOString(),
        } as Complaint);
    });
    return complaints;
}
