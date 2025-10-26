"use client";

import { APIProvider } from '@vis.gl/react-google-maps';

export function MapProvider({ children }: { children: React.ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background text-foreground">
        <div className="rounded-md border-l-4 border-destructive bg-destructive/10 p-4 text-destructive-foreground">
          <h3 className="font-bold">Google Maps API Key Missing</h3>
          <p>Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file.</p>
        </div>
      </div>
    );
  }

  return <APIProvider apiKey={apiKey} libraries={['places']}>{children}</APIProvider>;
}
