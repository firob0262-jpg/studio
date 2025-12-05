'use client';

import Link from 'next/link';
import { Pill, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/contexts/auth-provider';
import LoginButton from '@/components/auth/LoginButton';
import { Button } from '@/components/ui/button';

export default function Header() {
  const { isAdmin } = useAuth();

  return (
    <header className="bg-card shadow-sm sticky top-0 z-40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Pill className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold text-foreground">PharmaConnect</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          {isAdmin && (
            <Button variant="ghost" asChild>
              <Link href="/admin" className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4" />
                <span className='hidden sm:inline'>Tableau de bord</span>
              </Link>
            </Button>
          )}
          <LoginButton />
        </nav>
      </div>
    </header>
  );
}
