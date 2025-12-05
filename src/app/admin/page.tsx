'use client';
import { useAuth } from '@/contexts/auth-provider';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { ShieldAlert, LoaderCircle } from 'lucide-react';

export default function AdminPage() {
  const { isAdmin } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking auth status
    const timer = setTimeout(() => {
      if (!isAdmin) {
        router.push('/');
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [isAdmin, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
     // This part is mainly for the case where JS is disabled or the redirect is slow.
    return (
      <div className="container mx-auto flex flex-col items-center justify-center text-center py-20">
        <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-3xl font-bold">Accès non autorisé</h1>
        <p className="mt-2 text-muted-foreground">Vous devez être administrateur pour accéder à cette page.</p>
      </div>
    );
  }

  return <AdminDashboard />;
}
