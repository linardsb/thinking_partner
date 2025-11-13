'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  return (
    <header className="h-16 bg-white border-b border-border-light px-6 md:px-12 flex items-center justify-between">
      <Link href={user ? '/dashboard' : '/'} className="font-heading text-xl font-normal text-text-primary hover:text-accent transition-colors">
        Thinking Partner
      </Link>

      <nav className="flex items-center gap-6">
        {user ? (
          <>
            <Link
              href="/dashboard"
              className={`font-heading text-base transition-colors ${
                pathname === '/dashboard' ? 'text-accent' : 'text-text-secondary hover:text-accent'
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/profile"
              className={`font-heading text-base transition-colors ${
                pathname === '/profile' ? 'text-accent' : 'text-text-secondary hover:text-accent'
              }`}
            >
              Profile
            </Link>
            <button
              onClick={handleSignOut}
              className="font-heading text-base text-text-secondary hover:text-accent transition-colors"
            >
              Sign Out
            </button>
          </>
        ) : (
          <Link
            href="/auth/signin"
            className="btn-primary"
          >
            Sign In
          </Link>
        )}
      </nav>
    </header>
  );
}
