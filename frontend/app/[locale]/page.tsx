import LoginForm from "@/components/auth/LoginForm";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full">
      {/* Left Side - App Info */}
      <div className="hidden lg:flex w-1/2 bg-zinc-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-20" />
        </div>
        
        <div className="z-10">
          <div className="flex items-center gap-2 mb-8">
            <div className="h-8 w-8 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center">
              <span className="font-bold">FL</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Family Legacy</span>
          </div>
          
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Preserve Your <br />
            <span className="text-blue-400">Family's History</span> <br />
            Forever.
          </h1>
          
          <p className="text-zinc-400 text-lg max-w-md leading-relaxed">
            Capture stories, analyze memories with AI, and explore your family's legacy through an interactive timeline.
          </p>
        </div>

        <div className="z-10 grid grid-cols-2 gap-8 mt-12">
          <div>
            <h3 className="font-semibold text-white mb-2">Record</h3>
            <p className="text-sm text-zinc-400">Capture high-quality audio of family stories and memories.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Analyze</h3>
            <p className="text-sm text-zinc-400">AI automatically extracts events, dates, and values.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Explore</h3>
            <p className="text-sm text-zinc-400">Interactive timelines and chat interface for your history.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-2">Secure</h3>
            <p className="text-sm text-zinc-400">Your data is private and securely stored for generations.</p>
          </div>
        </div>

        <div className="z-10 text-xs text-zinc-600 mt-12">
          © {new Date().getFullYear()} Family Legacy App. All rights reserved.
        </div>
      </div>

      {/* Right Side - Login */}
      <div className="flex-1 flex items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Family Legacy</h1>
            <p className="text-zinc-500 mt-2">Preserve your history.</p>
          </div>
          
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
