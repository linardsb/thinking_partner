import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import Card from '@/components/ui/Card';

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/signin');
  }

  const { data: sessions } = await supabase
    .from('sessions')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false });

  return (
    <div className="min-h-screen bg-bg-secondary">
      <Header />

      <main className="max-w-[1200px] mx-auto px-6 md:px-12 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1>Your Sessions</h1>
          <Link href="/dashboard/new" className="btn-primary">
            New Session
          </Link>
        </div>

        {!sessions || sessions.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💭</div>
            <h3 className="mb-4">No sessions yet</h3>
            <p className="text-text-secondary mb-8">
              Start your first thinking session to begin working through ideas
            </p>
            <Link href="/dashboard/new" className="btn-primary inline-block">
              Start Your First Session
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sessions.map((session) => (
              <Link key={session.id} href={`/dashboard/session/${session.id}`}>
                <Card interactive>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="flex-1">{session.title}</h4>
                    <span
                      className={`text-xs px-2 py-1 rounded-sm ${
                        session.status === 'active'
                          ? 'bg-accent-extra-light text-accent'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {session.status}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                    {session.initial_problem}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {new Date(session.updated_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
