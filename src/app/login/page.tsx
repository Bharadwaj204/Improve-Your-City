"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Building } from 'lucide-react';
import AuthForm from '@/components/auth/AuthForm';

export default function LoginPage() {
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
                <h1 className="text-3xl font-bold">Login</h1>
            </div>
          <p className="text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        {isClient ? <AuthForm mode="login" /> : null}
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="underline text-primary">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
