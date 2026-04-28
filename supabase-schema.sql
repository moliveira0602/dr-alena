-- Dr. Alena - Database Schema for Supabase
-- Run ALL these statements together in the SQL Editor

-- 1. Organizations table
CREATE TABLE public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  organization_id UUID,
  role TEXT DEFAULT 'user',
  specialty TEXT,
  phone TEXT,
  bio TEXT,
  avatar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Clients table
CREATE TABLE public.clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  last_visit TIMESTAMPTZ,
  next_appointment TIMESTAMPTZ,
  status TEXT DEFAULT 'active',
  satisfaction INTEGER DEFAULT 5,
  organization_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Appointments table
CREATE TABLE public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date TIMESTAMPTZ NOT NULL,
  client TEXT NOT NULL,
  type TEXT,
  status TEXT DEFAULT 'scheduled',
  organization_id UUID
);

-- 5. Treatments table
CREATE TABLE public.treatments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  description TEXT,
  price NUMERIC(10,2),
  duration INTEGER,
  organization_id UUID
);

-- 6. Transactions table
CREATE TABLE public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount NUMERIC(10,2) NOT NULL,
  type TEXT NOT NULL,
  category TEXT,
  description TEXT,
  date TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'paid',
  organization_id UUID
);

-- 7. Notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT DEFAULT 'info',
  title TEXT NOT NULL,
  message TEXT,
  read BOOLEAN DEFAULT FALSE,
  organization_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Insert demo organization
INSERT INTO organizations (id, name, slug) 
VALUES ('00000000-0000-0000-0000-000000000001', 'Demo Clinic', 'demo-clinic');

-- 9. Insert demo profile
INSERT INTO profiles (id, email, name, role, organization_id) 
VALUES ('692bcdb5-ebde-4cf6-916b-663b7ac9a945', 'demo@dralena.online', 'Demo User', 'demo', '00000000-0000-0000-0000-000000000001');