'use client';

import { useEffect, useState, useRef, use } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Header from '@/components/Header';
import Button from '@/components/ui/Button';
import Loading from '@/components/ui/Loading';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

interface Session {
  id: string;
  title: string;
  status: string;
}

export default function SessionChat({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    loadSession();
    loadMessages();
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadSession = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push('/auth/signin');
        return;
      }

      const { data, error } = await supabase
        .from('sessions')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

      if (error || !data) {
        setError('Session not found');
        setIsLoading(false);
        return;
      }

      setSession(data);
    } catch (err) {
      setError('Failed to load session');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('session_id', id)
        .order('created_at', { ascending: true });

      if (error) throw error;

      setMessages(data || []);

      // If there's only one message (the initial problem), automatically get AI response
      if (data && data.length === 1) {
        await sendMessage(data[0].content, true);
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const sendMessage = async (messageContent?: string, skipSave = false) => {
    const content = messageContent || inputMessage.trim();
    if (!content || isSending) return;

    setIsSending(true);
    setError('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: id,
          message: content,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      const data = await response.json();

      if (!skipSave) {
        // Add user message
        const userMessage: Message = {
          id: Date.now().toString(),
          role: 'user',
          content,
          created_at: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, userMessage]);
      }

      // Add assistant message
      const assistantMessage: Message = {
        id: data.id,
        role: 'assistant',
        content: data.message,
        created_at: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);

      setInputMessage('');
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-secondary">
        <Header />
        <Loading />
      </div>
    );
  }

  if (error && !session) {
    return (
      <div className="min-h-screen bg-bg-secondary">
        <Header />
        <div className="max-w-[800px] mx-auto px-6 py-12 text-center">
          <h3 className="mb-4">Error</h3>
          <p className="text-text-secondary mb-8">{error}</p>
          <Button onClick={() => router.push('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-bg-secondary">
      {/* Header */}
      <div className="h-16 bg-white border-b border-border-light px-6 md:px-12 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-text-secondary hover:text-accent transition-colors"
          >
            ← Back
          </button>
          <h4 className="font-normal">{session?.title}</h4>
        </div>
        <span
          className={`text-xs px-3 py-1 rounded-sm ${
            session?.status === 'active'
              ? 'bg-accent-extra-light text-accent'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          {session?.status}
        </span>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 md:px-12 py-6 bg-bg-secondary">
        <div className="max-w-[800px] mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] p-4 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-accent text-white rounded-br-none'
                    : 'bg-bg-tertiary text-text-primary rounded-bl-none'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                <p
                  className={`text-xs mt-2 ${
                    message.role === 'user' ? 'text-accent-light' : 'text-text-secondary'
                  }`}
                >
                  {new Date(message.created_at).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex justify-start">
              <div className="bg-bg-tertiary text-text-primary p-4 rounded-lg rounded-bl-none">
                <div className="flex gap-2">
                  <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border-light bg-white px-6 md:px-12 py-4 flex-shrink-0">
        <form onSubmit={handleSubmit} className="max-w-[800px] mx-auto flex gap-4">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-h-[80px] p-4 border border-border-medium rounded-md font-body resize-none focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent-extra-light"
            disabled={isSending}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <Button type="submit" isLoading={isSending} className="self-end">
            Send
          </Button>
        </form>
        {error && (
          <p className="text-sm text-red-500 mt-2 text-center max-w-[800px] mx-auto">{error}</p>
        )}
      </div>
    </div>
  );
}
