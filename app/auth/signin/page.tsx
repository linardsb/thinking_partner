'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setMessage('');

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      setMessage('Check your email for the magic link!');
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary flex items-center justify-center px-6">
      <div className="w-full max-w-[400px] bg-white border border-border-light rounded-lg p-12">
        <div className="text-center mb-8">
          <Link href="/" className="font-heading text-xl font-normal text-text-primary hover:text-accent transition-colors">
            Thinking Partner
          </Link>
        </div>

        <h2 className="text-center mb-8">Sign in to Thinking Partner</h2>

        <form onSubmit={handleSubmit}>
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            disabled={isLoading}
          />

          <Button type="submit" isLoading={isLoading} className="w-full">
            Send Magic Link
          </Button>
        </form>

        {message && (
          <div className="mt-6 p-4 bg-accent-extra-light border border-accent-light rounded-sm text-center">
            <p className="text-sm text-accent">{message}</p>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-sm text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <p className="text-sm text-text-secondary text-center mt-6">
          We'll send you a magic link to sign in
        </p>
      </div>
    </div>
  );
}
