"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useFirebaseApp } from '@/firebase';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { addComplaint } from '@/services/complaint-service';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Upload } from 'lucide-react';
import Image from 'next/image';
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import LocationSearch from '@/components/map/LocationSearch';

const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }).refine(val => val.lat !== 0 && val.lng !== 0, { message: 'Please select a location on the map.' }),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required.'),
});

type FormValues = z.infer<typeof formSchema>;


export default function ReportIssuePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const firestore = useFirestore();
  const firebaseApp = useFirebaseApp();
  const storage = firebaseApp ? getStorage(firebaseApp) : null;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      location: { lat: 40.7128, lng: -74.0060 }, // Default to NYC
      image: new File([], ""),
    },
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const onSubmit = async (values: FormValues) => {
    if (!user || !firestore || !storage) {
      toast({ variant: 'destructive', title: 'Not authenticated or services unavailable' });
      return;
    }
    setIsSubmitting(true);
    try {
      const imageRef = ref(storage, `complaints/${user.uid}/${Date.now()}_${values.image.name}`);
      await uploadBytes(imageRef, values.image);
      const imageUrl = await getDownloadURL(imageRef);

      const newComplaintData = {
        userId: user.uid,
        title: values.title,
        description: values.description,
        location: values.location,
        imageUrl: imageUrl,
        imageHint: 'custom upload',
        user: {
            displayName: user.displayName,
            photoURL: user.photoURL,
        }
      };
      await addComplaint(firestore, newComplaintData);
      toast({ title: 'Success!', description: 'Your report has been submitted.' });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Submission Error', description: error.message || 'Could not submit your report.' });
      setIsSubmitting(false);
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-3xl">Report a New Issue</CardTitle>
          <CardDescription>Fill out the details below to submit a civic issue report.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Issue Title</FormLabel>
                    <FormControl><Input placeholder="e.g., Large pothole on Main St" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl><Textarea placeholder="Provide as much detail as possible..." {...field} rows={5} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="image"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Upload Photo</FormLabel>
                    <FormControl>
                        <div className='flex items-center gap-4'>
                            <Button asChild variant="outline">
                                <label htmlFor="file-upload" className="cursor-pointer">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Choose File
                                </label>
                            </Button>
                            <Input id="file-upload" type="file" className="hidden" accept="image/*" onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    onChange(file);
                                    setImagePreview(URL.createObjectURL(file));
                                }
                            }} {...rest}/>
                            {imagePreview && <Image src={imagePreview} alt="Preview" width={80} height={80} className="rounded-md object-cover" />}
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <LocationSearch
                        initialCenter={field.value}
                        onLocationChange={(loc) => form.setValue('location', loc, { shouldValidate: true })}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
