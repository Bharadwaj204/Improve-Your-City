"use client";

import Link from 'next/link';
import { Building, LogOut, Menu, User, Wrench, Moon, Sun } from 'lucide-react';
import { useUser, useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import React from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '../ui/skeleton';
import { useTheme } from 'next-themes';

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <Link href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
    {children}
  </Link>
);

const ThemeToggle = () => {
    const { setTheme, theme } = useTheme()
   
    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}


export default function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const [isSheetOpen, setSheetOpen] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      user.getIdTokenResult().then(idTokenResult => {
        setIsAdmin(!!idTokenResult.claims.admin);
      });
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  const handleSignOut = async () => {
    await auth.signOut();
    router.push('/');
  };

  const NavLinks = () => (
    <>
      {user && (
        <>
          <NavLink href="/dashboard">My Reports</NavLink>
          {isAdmin && <NavLink href="/admin">Admin Dashboard</NavLink>}
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Building className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">CivicReporter</span>
        </Link>
        <nav className="hidden md:flex flex-1 items-center space-x-6">
          <NavLinks />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          {isUserLoading ? (
             <Skeleton className="h-10 w-24 rounded-md" />
          ) : user ? (
            <>
              <Button onClick={() => router.push('/report-issue')} className='hidden sm:inline-flex'>
                <Wrench className="mr-2 h-4 w-4" /> Report an Issue
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                      <AvatarFallback>
                        {user.displayName?.charAt(0).toUpperCase() ?? <User />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                    <Wrench className="mr-2 h-4 w-4" />
                    <span>My Reports</span>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Admin</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <nav className="hidden md:flex items-center space-x-2">
              <Button variant="ghost" onClick={() => router.push('/login')}>Login</Button>
              <Button onClick={() => router.push('/signup')}>Sign Up</Button>
            </nav>
          )}

          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col space-y-4 p-4">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setSheetOpen(false)}>
                        <Building className="h-6 w-6 text-primary" />
                        <span className="font-bold">CivicReporter</span>
                    </Link>
                    <div className="flex flex-col space-y-2 pt-4">
                        {user && (
                            <>
                                <Link href="/dashboard" className="text-muted-foreground hover:text-primary py-2" onClick={() => setSheetOpen(false)}>My Reports</Link>
                                {isAdmin && <Link href="/admin" className="text-muted-foreground hover:text-primary py-2" onClick={() => setSheetOpen(false)}>Admin Dashboard</Link>}
                                <hr className="my-2"/>
                            </>
                        )}
                        {!user && !isUserLoading && (
                            <div className='flex flex-col space-y-2'>
                                <Button variant="ghost" onClick={() => {router.push('/login'); setSheetOpen(false);}}>Login</Button>
                                <Button onClick={() => {router.push('/signup'); setSheetOpen(false)}}>Sign Up</Button>
                            </div>
                        )}
                    </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
