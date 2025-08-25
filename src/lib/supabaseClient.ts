import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Contact form schema suggestion
export interface ContactFormData {
  name: string
  email: string
  message: string
  company?: string
  projectType?: string
  budget?: string
}
