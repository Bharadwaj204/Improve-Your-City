"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building } from 'lucide-react';
import AuthForm from '@/components/auth/AuthForm';

export default function SignupPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="container flex h-[calc(100vh-8rem)] items-center justify-center py-12">
      <div className="mx-auto grid w-[350px] gap-6">
        <div className="grid gap-2 text-center">
            <div className="flex justify-center items-center gap-2">
                <Building className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold">Sign Up</h1>
            </div>
          <p className="text-balance text-muted-foreground">
            Create an account to start improving your city
          </p>
        </div>
        {isClient ? <AuthForm mode="signup" /> : null}
        <div className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="underline text-primary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
