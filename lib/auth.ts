"use client"

import { createClient } from './supabase/client'

export type UserRole = 'reporter' | 'inspector' | 'admin' | 'super-admin'
export type Affiliation = 'citizen' | 'ngo' | 'cso' | 'government' | 'journalist'

export interface UserSession {
  id: string
  name: string
  role: UserRole
  affiliation: Affiliation
  district?: string
  phone?: string
  email: string
  isVerified: boolean
}

const supabase = createClient()

export const getSession = async (): Promise<UserSession | null> => {
  try {
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      console.log("[AUTH ENGINE] No authenticated user found:", authError)
      return null
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle() // maybeSingle prevents 406 errors if row is missing

    if (profileError) {
      console.error("[AUTH ENGINE ERROR] Failed to fetch profile:", profileError)
      return null
    }

    if (!profile) {
      console.warn("[AUTH ENGINE WARNING] User authenticated but no profile row found in 'public.profiles'.")
      return null
    }

    console.log("[AUTH ENGINE SUCCESS] Profile localized for:", profile.full_name)

    return {
      id: user.id,
      name: profile.full_name,
      email: profile.email,
      role: profile.role as UserRole,
      affiliation: profile.affiliation as Affiliation,
      district: profile.district,
      phone: profile.phone,
      isVerified: profile.is_verified
    }
  } catch (err) {
    console.error("[AUTH ENGINE CRITICAL] Unexpected error during session fetch:", err)
    return null
  }
}

export const clearSession = async () => {
  await supabase.auth.signOut()
}

export const requestMagicLink = async (email: string, isRegistering: boolean = false) => {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      // shouldCreateUser: true allows new users to register via OTP code
      shouldCreateUser: true 
    }
  })
  if (error) throw error
}

export const verifyOtp = async (email: string, token: string) => {
  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email'
  })
  if (error) throw error
}

export const registerUserMetadata = async (data: any) => {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Profile update logic
  const { error: profileError } = await supabase
    .from('profiles')
    .update({
      full_name: data.name,
      affiliation: data.affiliation,
      district: data.district,
      phone: data.phone,
      work_id: data.workId
    })
    .eq('id', user.id)

  if (profileError) throw profileError
  return user
}
