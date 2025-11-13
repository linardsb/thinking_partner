# Quick Start Guide

Your Thinking Partner MVP is ready! Follow these steps to get it running.

## ✅ What's Already Done

- ✓ Next.js 14 project initialized
- ✓ All dependencies installed (412 packages)
- ✓ TypeScript configured
- ✓ Tailwind CSS with custom design tokens
- ✓ All pages and components created
- ✓ Claude API integration ready
- ✓ Supabase configuration files ready
- ✓ `.env.local` file created

## 🚀 Steps to Launch

### 1. Set Up Supabase (5 minutes)

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to finish setting up
3. Go to **SQL Editor** in the left sidebar
4. Copy the contents of `supabase/schema.sql`
5. Paste and run it in the SQL Editor
6. Go to **Settings > API** to get your keys

### 2. Configure Environment Variables (2 minutes)

Edit `.env.local` and replace the placeholders:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

**Get your Anthropic API key:**
- Visit [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Create a new API key

### 3. Configure Supabase Auth (1 minute)

In your Supabase project:
1. Go to **Authentication > URL Configuration**
2. Add redirect URL: `http://localhost:3000/auth/callback`

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 What You Can Do Now

1. **Sign In** - Click "Get Started" or "Sign In"
   - Enter your email
   - Check your email for the magic link
   - Click the link to sign in

2. **Create a Session** - Click "New Session"
   - Give it a title
   - Describe your problem or idea
   - Start chatting with Claude!

3. **Chat with AI** - The chat interface will:
   - Automatically respond to your initial problem
   - Save all messages to the database
   - Keep conversation history

4. **Manage Profile** - Click "Profile" to:
   - Set your display name
   - Add your occupation
   - Write a bio

## 📁 Project Structure

```
thinking-partner/
├── app/                      # Next.js App Router pages
│   ├── api/chat/            # Claude API endpoint
│   ├── auth/                # Authentication pages
│   ├── dashboard/           # User dashboard & sessions
│   ├── profile/             # User profile
│   └── page.tsx             # Landing page
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   └── Header.tsx           # Navigation header
├── lib/supabase/           # Supabase utilities
├── types/                   # TypeScript types
└── supabase/               # Database schema
```

## 🎨 Design System

The app uses a professional design system:
- **Typography:** Baskerville (body) + Raleway (headers)
- **Colors:** Neutral grays + Teal accent (#0D9488)
- **Spacing:** 8px grid system
- **Responsive:** Mobile-first design

See `DESIGN_SPEC.md` for complete design guidelines.

## 🔧 Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🚢 Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

**Important:** Add production redirect URL in Supabase:
- `https://your-app.vercel.app/auth/callback`

## 📊 Database Schema

Your Supabase database has 3 tables:

**profiles** - User information
- display_name, occupation, bio

**sessions** - Thinking sessions
- title, initial_problem, status (active/completed)

**messages** - Chat messages
- session_id, role (user/assistant), content

All tables have Row Level Security (RLS) enabled to protect user data.

## 🐛 Troubleshooting

**"Missing environment variables"**
- Check that `.env.local` has all three variables filled in
- Restart the dev server after changing `.env.local`

**"Failed to fetch"**
- Verify Supabase URL and keys are correct
- Check that you ran the database schema

**"Unauthorized"**
- Make sure you're signed in
- Check that auth callback URL is configured

**Magic link not working**
- Check spam folder
- Verify email in Supabase logs
- Make sure redirect URL is set correctly

## 📚 Next Steps

Your MVP is complete! Consider adding:
- Session templates
- Export conversations
- Analytics dashboard
- Email notifications
- Session sharing
- Dark mode

## 🆘 Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review [DESIGN_SPEC.md](DESIGN_SPEC.md) for design guidelines
- Check Supabase logs for auth/database issues
- Check browser console for frontend errors

---

**Ready to start thinking?** 💭

Run `npm run dev` and visit [http://localhost:3000](http://localhost:3000)
