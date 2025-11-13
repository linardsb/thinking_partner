import Link from 'next/link';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="max-w-[800px] mx-auto px-6 md:px-12 pt-16 md:pt-24 text-center">
        <h1 className="text-4xl md:text-5xl mb-6">Thinking Buddy</h1>
        <p className="text-lg text-text-secondary mb-12">
          Work through problems and ideas with an intelligent partner that helps you think deeper
        </p>
        <Link href="/auth/signin" className="btn-primary inline-block min-w-[200px]">
          Get Started
        </Link>
      </section>

      {/* Features Section */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 mt-16 md:mt-24 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">💭</div>
            <h3 className="text-xl mb-2">Structured Thinking</h3>
            <p className="text-text-secondary">
              Break down complex problems into manageable pieces through guided conversation
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl mb-2">Persistent Sessions</h3>
            <p className="text-text-secondary">
              All your thinking sessions are saved so you can pick up where you left off
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl mb-2">AI-Powered Insights</h3>
            <p className="text-text-secondary">
              Get thoughtful questions and perspectives powered by Claude AI
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
