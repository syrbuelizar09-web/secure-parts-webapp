-- Users table (extends Supabase Auth)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  full_name TEXT,
  preferred_language TEXT DEFAULT 'en',
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin', 'owner')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chat sessions to group messages
CREATE TABLE public.chat_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id),
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Individual chat messages
CREATE TABLE public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID REFERENCES public.chat_sessions(id),
  role TEXT CHECK (role IN ('user', 'ai')),
  content TEXT,
  type TEXT DEFAULT 'text', -- 'text' or 'link'
  metadata JSONB, -- stores url, vendor, price etc for links
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Search requests for tracking and analytics
CREATE TABLE public.search_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id),
  query TEXT,
  parsed_json JSONB,
  language TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Results returned for search requests
CREATE TABLE public.search_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  request_id UUID REFERENCES public.search_requests(id),
  vendor TEXT,
  title TEXT,
  price DECIMAL,
  url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Track user actions (Buy, Details clicks)
CREATE TABLE public.user_actions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id),
  action_type TEXT, -- 'buy', 'details'
  result_id UUID REFERENCES public.search_results(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_actions ENABLE ROW LEVEL SECURITY;

-- Basic Policies (Users can only see their own data)
CREATE POLICY "Users can view own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can view own sessions" ON public.chat_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own messages" ON public.chat_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.chat_sessions WHERE id = chat_messages.session_id AND user_id = auth.uid())
);
