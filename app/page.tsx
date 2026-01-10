import AuthButton from '@/components/auth-button'
import RoadmapSection from '@/components/roadmap-section'
import ThemeToggle from '@/components/theme-toggle'

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#1a1a1a] text-black dark:text-[#e8e8e8]">
      {/* Header */}
      <header className="border-b-4 border-black dark:border-[#e8e8e8] bg-[#C4C4C4] dark:bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black tracking-tight font-[family-name:var(--font-space-grotesk)]">
                AI/ML ROADMAP
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <AuthButton />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b-4 border-black dark:border-[#e8e8e8] bg-white dark:bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 bg-[#C4C4C4] dark:bg-[#2a2a2a] border-2 border-black dark:border-[#e8e8e8] mb-8">
              <p className="text-sm font-bold uppercase tracking-wide">Learn at your own pace</p>
            </div>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-8 leading-tight font-[family-name:var(--font-space-grotesk)]">
              Hello.<br />
              I'm your AI/ML<br />
              learning path.
            </h2>
            
            <p className="text-xl mb-8 max-w-2xl">
              A structured roadmap with video tutorials covering Python fundamentals, data science libraries, and version control. Track your progress and master the essentials.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="border-b-4 border-black dark:border-[#e8e8e8] bg-[#E2E2E2] dark:bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h3 className="text-xl font-black mb-6 uppercase tracking-wide">Quick stats</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#2a2a2a] border-2 border-black dark:border-[#e8e8e8] p-6 hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors cursor-pointer">
              <div className="text-4xl font-black mb-2">8</div>
              <p className="font-bold">Python Topics</p>
              <p className="text-sm mt-1 opacity-70">From basics to advanced</p>
            </div>
            
            <div className="bg-white dark:bg-[#2a2a2a] border-2 border-black dark:border-[#e8e8e8] p-6 hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors cursor-pointer">
              <div className="text-4xl font-black mb-2">3</div>
              <p className="font-bold">Data Science Libraries</p>
              <p className="text-sm mt-1 opacity-70">NumPy, Pandas, Matplotlib</p>
            </div>
            
            <div className="bg-white dark:bg-[#2a2a2a] border-2 border-black dark:border-[#e8e8e8] p-6 hover:bg-black hover:text-white dark:hover:bg-[#e8e8e8] dark:hover:text-black transition-colors cursor-pointer">
              <div className="text-4xl font-black mb-2">100%</div>
              <p className="font-bold">Progress Tracking</p>
              <p className="text-sm mt-1 opacity-70">Save your journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <RoadmapSection />

      {/* Footer */}
      <footer className="border-t-4 border-black dark:border-[#e8e8e8] bg-[#C4C4C4] dark:bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-sm font-bold uppercase tracking-wide">
            Your roadmap to mastering AI & Machine Learning
          </p>
        </div>
      </footer>
    </div>
  )
}
