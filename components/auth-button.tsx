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
      const redirectUrl = process.env.NODE_ENV === 'production' 
        ? 'https://aiml-roadmap-coe.vercel.app/auth/callback'
        : 'http://localhost:3000/auth/callback'
        
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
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
      // Clear local storage and session storage
      localStorage.clear()
      sessionStorage.clear()
      
      const { error } = await supabase.auth.signOut({
        scope: 'global'
      })
      if (error) throw error
      
      // Force reload to clear any cached state
      window.location.reload()
    } catch (error) {
      console.error('Error signing out:', error)
      // Force reload even if there's an error
      window.location.reload()
    }
  }, [authLoading])

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        <span className="text-sm text-gray-600 dark:text-gray-300">Loading...</span>
      </div>
    )
  }

  if (user) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200/50 dark:border-green-700/50 shadow-sm">
          <UserIcon className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300 truncate max-w-[120px] sm:max-w-none">
            {user.user_metadata?.full_name || user.email}
          </span>
        </div>
        <button
          onClick={handleSignOut}
          disabled={authLoading}
          className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 dark:from-red-900/20 dark:to-pink-900/20 dark:hover:from-red-900/30 dark:hover:to-pink-900/30 text-red-600 dark:text-red-400 rounded-xl border border-red-200/50 dark:border-red-700/50 shadow-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md"
        >
          {authLoading ? (
            <div className="w-4 h-4 border-2 border-red-400 border-t-red-600 rounded-full animate-spin"></div>
          ) : (
            <LogOut className="w-4 h-4 flex-shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium hidden sm:inline">Sign Out</span>
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleSignIn}
      disabled={authLoading}
      className="flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
    >
      {authLoading ? (
        <div className="w-4 h-4 border-2 border-white/70 border-t-white rounded-full animate-spin"></div>
      ) : (
        <LogIn className="w-4 h-4 flex-shrink-0" />
      )}
      <span className="text-xs sm:text-sm font-medium">
        {authLoading ? 'Signing in...' : 'Sign in'}
      </span>
    </button>
  )
}