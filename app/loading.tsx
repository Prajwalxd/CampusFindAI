export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary mx-auto">
          <svg className="h-6 w-6 text-primary-foreground animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <p className="text-body text-muted-foreground">Loading CampusFind AI...</p>
        <div className="flex justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary/30 animate-pulse" style={{ animationDelay: '0ms' }} />
          <div className="h-2 w-2 rounded-full bg-primary/30 animate-pulse" style={{ animationDelay: '120ms' }} />
          <div className="h-2 w-2 rounded-full bg-primary/30 animate-pulse" style={{ animationDelay: '240ms' }} />
        </div>
      </div>
    </div>
  )
}