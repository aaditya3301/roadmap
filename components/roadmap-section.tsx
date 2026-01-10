'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { supabase } from '@/lib/supabase'
import { roadmapData, categories, categoryLinks, Topic } from '@/lib/roadmap-data'
import { User } from '@supabase/supabase-js'
import { Check, Square, ChevronDown, ChevronRight, X, Lock, LogIn, Youtube, PlayCircle } from 'lucide-react'

interface UserProgress {
  [topicId: string]: boolean
}

export default function RoadmapSection() {
  const [user, setUser] = useState<User | null>(null)
  const [progress, setProgress] = useState<UserProgress>({})
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const [collapsedSections, setCollapsedSections] = useState<{[key: string]: boolean}>({})
  const [showLoginPopup, setShowLoginPopup] = useState(false)

  const loadUserProgress = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_progress')
        .select('topic_id, completed')
        .eq('user_id', userId)

      if (error) throw error

      const progressMap: UserProgress = {}
      data?.forEach(item => {
        progressMap[item.topic_id] = item.completed
      })
      setProgress(progressMap)
    } catch (error) {
      console.error('Error loading progress:', error)
    }
  }, [])

  useEffect(() => {
    let mounted = true

    const initializeData = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (mounted) {
          setUser(session?.user ?? null)
          if (session?.user) {
            await loadUserProgress(session.user.id)
          }
          setLoading(false)
        }
      } catch (error) {
        console.error('Error initializing:', error)
        if (mounted) {
          setLoading(false)
        }
      }
    }

    initializeData()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (mounted) {
        setUser(session?.user ?? null)
        if (session?.user) {
          await loadUserProgress(session.user.id)
        } else {
          setProgress({})
        }
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [loadUserProgress])

  const toggleProgress = useCallback(async (topicId: string) => {
    if (!user) {
      setShowLoginPopup(true)
      return
    }
    
    if (updating === topicId) return

    const currentCompleted = progress[topicId] || false
    const newCompleted = !currentCompleted
    setUpdating(topicId)
    
    // Optimistic update
    setProgress(prev => ({
      ...prev,
      [topicId]: newCompleted
    }))

    try {
      const { error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: user.id,
          topic_id: topicId,
          completed: newCompleted,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,topic_id'
        })

      if (error) throw error
    } catch (error) {
      console.error('Error updating progress:', error)
      // Revert optimistic update on error
      setProgress(prev => ({
        ...prev,
        [topicId]: currentCompleted
      }))
    } finally {
      setUpdating(null)
    }
  }, [user, progress, updating])

  const toggleSection = useCallback((category: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }, [])

  const handleSignIn = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      if (error) throw error
      setShowLoginPopup(false)
    } catch (error) {
      console.error('Error signing in:', error)
    }
  }, [])

  const stats = useMemo(() => {
    const completed = Object.values(progress).filter(Boolean).length
    const total = roadmapData.length
    return { 
      completed, 
      total, 
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0 
    }
  }, [progress])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Login Popup Modal */}
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 max-w-md w-full mx-4 overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Lock className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Sign In Required
                  </h3>
                </div>
                <button
                  onClick={() => setShowLoginPopup(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
              
              <div className="text-center mb-6">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Sign in with Google to track your progress and save your learning journey across all devices!
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Progress tracking</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Cloud sync</span>
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Free forever</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={handleSignIn}
                  className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  <LogIn className="w-5 h-5" />
                  <span className="font-medium">Sign in with Google</span>
                </button>
                
                <button
                  onClick={() => setShowLoginPopup(false)}
                  className="w-full px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                >
                  Continue browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {user && (
        <div className="mb-6 sm:mb-8 p-6 sm:p-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50 shadow-lg backdrop-blur-sm">
          <h2 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-blue-900 dark:from-white dark:to-blue-100 bg-clip-text text-transparent mb-4">
            Your Progress
          </h2>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex-1 bg-gray-200/70 dark:bg-gray-700/70 rounded-full h-3 sm:h-4 shadow-inner">
              <div 
                className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-3 sm:h-4 rounded-full transition-all duration-500 shadow-sm"
                style={{ width: `${stats.percentage}%` }}
              ></div>
            </div>
            <span className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300 whitespace-nowrap px-3 py-1 bg-white/70 dark:bg-gray-800/70 rounded-full shadow-sm">
              {stats.completed}/{stats.total} ({stats.percentage}%)
            </span>
          </div>
        </div>
      )}

      <div className="space-y-6 sm:space-y-8">
        {categories.map(category => {
          // Handle "Coming Soon" section
          if (category === 'Coming Soon') {
            return (
              <div key={category} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                <div className="px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-gray-50 to-blue-50/50 dark:from-gray-700/50 dark:to-blue-900/20 border-b border-gray-200/50 dark:border-gray-600/50">
                  <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-gray-900 to-blue-900 dark:from-white dark:to-blue-100 bg-clip-text text-transparent">
                    {category}
                  </h3>
                </div>
                
                <div className="p-8 sm:p-12 text-center bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 to-purple-900 dark:from-white dark:to-purple-100 bg-clip-text text-transparent mb-3">
                    More Sections Coming Soon!
                  </h4>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                    We're working on adding Mathematics & Statistics, Data Science & Analysis, 
                    Machine Learning, Deep Learning, and MLOps & Production sections.
                  </p>
                </div>
              </div>
            )
          }

          const categoryTopics = roadmapData.filter(topic => topic.category === category)
          const categoryCompleted = categoryTopics.filter(topic => progress[topic.id]).length
          const isCollapsed = collapsedSections[category]
          
          // Handle Section 3 (Git) with no subtopics - collapsible with video link
          if (category === 'Section 3: Version Control (Git)') {
            return (
              <div key={category} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-gray-50 to-blue-50/50 dark:from-gray-700/50 dark:to-blue-900/20 border-b border-gray-200/50 dark:border-gray-600/50">
                  <button
                    onClick={() => toggleSection(category)}
                    className="w-full group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className={`p-1 rounded-lg transition-all duration-200 ${isCollapsed ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-blue-500 shadow-lg'}`}>
                          {isCollapsed ? (
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-gray-900 to-blue-900 dark:from-white dark:to-blue-100 bg-clip-text text-transparent text-left">
                          {category}
                        </h3>
                      </div>
                      {categoryLinks[category] && (
                        <a
                          href={categoryLinks[category]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xs sm:text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Youtube className="w-4 h-4" />
                          <span className="hidden sm:inline">Watch Video</span>
                          <span className="sm:hidden">Video</span>
                        </a>
                      )}
                    </div>
                  </button>
                </div>
                
                {!isCollapsed && (
                  <div className="p-6 sm:p-8 text-center bg-gradient-to-br from-green-50/50 to-blue-50/50 dark:from-green-900/10 dark:to-blue-900/10">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold bg-gradient-to-r from-gray-900 to-blue-900 dark:from-white dark:to-blue-100 bg-clip-text text-transparent mb-2">
                      Complete Git Tutorial
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
                      Watch the comprehensive Git tutorial to master version control, branching, and collaboration.
                    </p>
                  </div>
                )}
              </div>
            )
          }
          
          return (
            <div key={category} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-gray-50 to-blue-50/50 dark:from-gray-700/50 dark:to-blue-900/20 border-b border-gray-200/50 dark:border-gray-600/50">
                <button
                  onClick={() => toggleSection(category)}
                  className="w-full group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className={`p-1 rounded-lg transition-all duration-200 ${isCollapsed ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-blue-500 shadow-lg'}`}>
                        {isCollapsed ? (
                          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-white flex-shrink-0" />
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-gray-900 to-blue-900 dark:from-white dark:to-blue-100 bg-clip-text text-transparent text-left">
                        {category}
                      </h3>
                    </div>
                    {user && (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full shadow-sm"></div>
                        <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap ml-2">
                          {categoryCompleted}/{categoryTopics.length}
                        </span>
                      </div>
                    )}
                  </div>
                </button>
                
                {categoryLinks[category] && (
                  <a
                    href={categoryLinks[category]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch Full Playlist</span>
                  </a>
                )}
              </div>
              
              {!isCollapsed && (
                <div className="p-4 sm:p-6 bg-gradient-to-br from-white to-blue-50/30 dark:from-gray-800 dark:to-blue-900/10">
                  <div className="grid gap-3 sm:gap-4">
                    {categoryTopics.map(topic => (
                      <div 
                        key={topic.id}
                        className="group flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl border border-gray-200/70 dark:border-gray-600/70 hover:border-blue-300/70 dark:hover:border-blue-600/70 bg-white/80 dark:bg-gray-700/50 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 backdrop-blur-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]"
                      >
                        <button
                          onClick={() => toggleProgress(topic.id)}
                          disabled={updating === topic.id}
                          className="flex-shrink-0 mt-0.5 sm:mt-1 p-1 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-200 disabled:opacity-50"
                        >
                          {updating === topic.id ? (
                            <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-blue-400 border-t-blue-600 rounded-full animate-spin"></div>
                          ) : progress[topic.id] ? (
                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-md flex items-center justify-center shadow-sm">
                              <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                            </div>
                          ) : (
                            <Square className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 hover:text-blue-500 transition-colors" />
                          )}
                        </button>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className={`text-sm sm:text-base font-semibold transition-all duration-200 ${progress[topic.id] ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white group-hover:text-blue-900 dark:group-hover:text-blue-100'}`}>
                              {topic.title}
                            </h4>
                            {topic.videos && (
                              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-md whitespace-nowrap border border-blue-200/50 dark:border-blue-700/50 shadow-sm">
                                <PlayCircle className="w-3 h-3 flex-shrink-0" />
                                <span>Videos {topic.videos}</span>
                              </div>
                            )}
                            {topic.playlistLink && (
                              <a
                                href={topic.playlistLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xs font-medium rounded-md whitespace-nowrap shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Youtube className="w-3 h-3 flex-shrink-0" />
                                <span>Playlist</span>
                              </a>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                            {topic.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}