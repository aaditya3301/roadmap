'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { User } from '@supabase/supabase-js'
import { LogIn, LogOut, User as UserIcon } from 'lucide-react'

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(false)

  useEffect(() => {
    let mounted = true

    // Get initial session
    const getSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        if (error) throw error
        if (mounted) {
          setUser(session?.user ?? null)
          setLoading(false)
        }
      } catch (error) {
        console.error('Error getting session:', error)
        if (mounted) {
          setLoading(false)
        }
      }
    }

    getSession()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null)
        setLoading(false)
        setAuthLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const handleSignIn = useCallback(async () => {
    if (authLoading) return
    
    setAuthLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      if (error) throw error
    } catch (error) {
      console.error('Error signing in:', error)
      setAuthLoading(false)
    }
  }, [authLoading])

  const handleSignOut = useCallback(async () => {
    if (authLoading) return
    
    setAuthLoading(true)
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    } catch (error) {
      console.error('Error signing out:', error)
    } finally {
      setAuthLoading(false)
    }
  }, [authLoading])

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 border-2 border-black dark:border-[#e8e8e8]">
        <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin"></div>
        <span className="text-sm font-bold uppercase">Loading...</span>
      </div>
    )
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#C4C4C4] border-2 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a]">
          <UserIcon className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm font-bold truncate max-w-[120px] sm:max-w-none">
            {user.user_metadata?.full_name || user.email}
          </span>
        </div>
        <button
          onClick={handleSignOut}
          disabled={authLoading}
          className="flex items-center gap-2 px-4 py-2 bg-black text-white dark:bg-[#e8e8e8] dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-[#e8e8e8] border-2 border-black dark:border-[#e8e8e8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold uppercase"
        >
          {authLoading ? (
            <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin"></div>
          ) : (
            <LogOut className="w-4 h-4 flex-shrink-0" />
          )}
          <span className="text-sm hidden sm:inline">Sign Out</span>
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleSignIn}
      disabled={authLoading}
      className="flex items-center gap-2 px-6 py-3 bg-black text-white dark:bg-[#e8e8e8] dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-[#e8e8e8] border-2 border-black dark:border-[#e8e8e8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold uppercase"
    >
      {authLoading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent animate-spin"></div>
      ) : (
        <LogIn className="w-4 h-4 flex-shrink-0" />
      )}
      <span className="text-sm">
        {authLoading ? 'Signing in...' : 'Sign in'}
      </span>
    </button>
  )
}