'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Header from '@/components/Header';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';

export default function NewSession() {
  const [title, setTitle] = useState('');
  const [initialProblem, setInitialProblem] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push('/auth/signin');
        return;
      }

      const { data: session, error: sessionError } = await supabase
        .from('sessions')
        .insert({
          user_id: user.id,
          title,
          initial_problem: initialProblem,
          status: 'active',
        })
        .select()
        .single();

      if (sessionError) throw sessionError;

      // Create initial user message
      await supabase.from('messages').insert({
        session_id: session.id,
        role: 'user',
        content: initialProblem,
      });

      router.push(`/dashboard/session/${session.id}`);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary">
      <Header />

      <main className="max-w-[800px] mx-auto px-6 md:px-12 py-12">
        <div className="bg-white border border-border-light rounded-lg p-8 md:p-12">
          <h2 className="mb-8">Start a New Session</h2>

          <form onSubmit={handleSubmit}>
            <Input
              label="Session Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What would you like to think about?"
              required
              disabled={isLoading}
            />

            <Textarea
              label="Initial Problem or Idea"
              value={initialProblem}
              onChange={(e) => setInitialProblem(e.target.value)}
              placeholder="Describe the problem or idea you want to explore..."
              rows={6}
              required
              disabled={isLoading}
              className="min-h-[120px]"
            />

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-sm">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div className="flex gap-4 justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.back()}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isLoading}>
                Start Session
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
