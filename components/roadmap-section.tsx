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
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 bg-white dark:bg-[#1a1a1a]">
      {/* Login Popup Modal */}
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1a1a1a] border-4 border-black dark:border-[#e8e8e8] max-w-md w-full">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-black dark:border-[#e8e8e8]">
                <h3 className="text-xl font-black uppercase">
                  Sign In Required
                </h3>
                <button
                  onClick={() => setShowLoginPopup(false)}
                  className="p-2 hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors border-2 border-black dark:border-[#e8e8e8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mb-6">
                <p className="mb-4 font-bold">
                  Track your progress and save your learning journey!
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={handleSignIn}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-black text-white dark:bg-[#e8e8e8] dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-[#e8e8e8] border-2 border-black dark:border-[#e8e8e8] transition-colors font-bold uppercase"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Sign in with Google</span>
                </button>
                
                <button
                  onClick={() => setShowLoginPopup(false)}
                  className="w-full px-6 py-4 border-2 border-black dark:border-[#e8e8e8] hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors font-bold uppercase"
                >
                  Continue browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {user && (
        <div className="mb-8 p-8 bg-white border-4 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a]">
          <h2 className="text-2xl font-black uppercase mb-4">
            Your Progress
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-[#C4C4C4] dark:bg-black border-2 border-black dark:border-[#e8e8e8] h-8">
              <div 
                className="bg-black dark:bg-[#e8e8e8] h-full transition-all duration-500"
                style={{ width: `${stats.percentage}%` }}
              ></div>
            </div>
            <span className="text-lg font-black px-4 py-2 border-2 border-black dark:border-[#e8e8e8]">
              {stats.completed}/{stats.total}
            </span>
          </div>
        </div>
      )}

      <div className="space-y-6 sm:space-y-8">
        {categories.map(category => {
          // Handle "Coming Soon" section
          if (category === 'Coming Soon') {
            return (
              <div key={category} className="bg-white border-4 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a] p-12 text-center">
                <h3 className="text-2xl font-black uppercase mb-4">
                  {category}
                </h3>
                <p className="text-lg">
                  More sections coming soon: Mathematics, Data Science, Machine Learning, Deep Learning, and MLOps.
                </p>
              </div>
            )
          }

          const categoryTopics = roadmapData.filter(topic => topic.category === category)
          const categoryCompleted = categoryTopics.filter(topic => progress[topic.id]).length
          const isCollapsed = collapsedSections[category]
          
          // Handle Section 3 (Git) with no subtopics - collapsible with video link
          if (category === 'Section 3: Version Control (Git)') {
            return (
              <div key={category} className="bg-white border-4 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a] mb-6">
                <div className="px-6 py-5 border-b-4 border-black dark:border-[#e8e8e8]">
                  <button
                    onClick={() => toggleSection(category)}
                    className="w-full group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div>
                          {isCollapsed ? (
                            <ChevronRight className="w-5 h-5 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 flex-shrink-0" />
                          )}
                        </div>
                        <h3 className="text-lg font-black uppercase text-left">
                          {category}
                        </h3>
                      </div>
                      {categoryLinks[category] && (
                        <a
                          href={categoryLinks[category]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white dark:bg-[#e8e8e8] dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-[#e8e8e8] border-2 border-black dark:border-[#e8e8e8] text-sm font-bold uppercase transition-colors"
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
                  <div className="p-8 text-center">
                    <h4 className="text-xl font-black uppercase mb-2">
                      Complete Git Tutorial
                    </h4>
                    <p className="text-base">
                      Master version control, branching, and collaboration.
                    </p>
                  </div>
                )}
              </div>
            )
          }
          
          return (
            <div key={category} className="bg-white border-4 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a] mb-6">
              <div className="px-6 py-5 border-b-4 border-black dark:border-[#e8e8e8]">
                <button
                  onClick={() => toggleSection(category)}
                  className="w-full group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div>
                        {isCollapsed ? (
                          <ChevronRight className="w-5 h-5 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 flex-shrink-0" />
                        )}
                      </div>
                      <h3 className="text-lg font-black uppercase text-left">
                        {category}
                      </h3>
                    </div>
                    {user && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black px-3 py-1 border-2 border-black dark:border-[#e8e8e8]">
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
                    className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-black text-white dark:bg-[#e8e8e8] dark:text-black hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-[#e8e8e8] border-2 border-black dark:border-[#e8e8e8] text-sm font-bold uppercase transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Youtube className="w-4 h-4" />
                    <span>Watch Full Playlist</span>
                  </a>
                )}
              </div>
              
              {!isCollapsed && (
                <div className="p-6">
                  <div className="space-y-3">
                    {categoryTopics.map(topic => (
                      <div 
                        key={topic.id}
                        className="group flex items-start gap-4 p-5 bg-[#E2E2E2] border-2 border-black dark:border-[#e8e8e8] dark:bg-[#1a1a1a] hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors"
                      >
                        <button
                          onClick={() => toggleProgress(topic.id)}
                          disabled={updating === topic.id}
                          className="flex-shrink-0 mt-1"
                        >
                          {updating === topic.id ? (
                            <div className="w-5 h-5 border-2 border-current border-t-transparent animate-spin"></div>
                          ) : progress[topic.id] ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            <Square className="w-5 h-5" />
                          )}
                        </button>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className={`text-base font-bold ${progress[topic.id] ? 'line-through opacity-50' : ''}`}>
                              {topic.title}
                            </h4>
                            {topic.videos && (
                              <div className="flex items-center gap-1.5 px-2.5 py-1 border-2 border-current text-xs font-bold uppercase whitespace-nowrap">
                                <PlayCircle className="w-3 h-3 flex-shrink-0" />
                                <span>Videos {topic.videos}</span>
                              </div>
                            )}
                            {topic.playlistLink && (
                              <a
                                href={topic.playlistLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-2.5 py-1 bg-black text-white dark:bg-[#e8e8e8] dark:text-black group-hover:bg-white group-hover:text-black dark:group-hover:bg-black dark:group-hover:text-[#e8e8e8] border-2 border-current text-xs font-bold uppercase whitespace-nowrap transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Youtube className="w-3 h-3 flex-shrink-0" />
                                <span>Playlist</span>
                              </a>
                            )}
                          </div>
                          <p className="text-sm mt-1">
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