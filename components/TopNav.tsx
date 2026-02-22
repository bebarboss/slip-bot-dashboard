export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-8">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold text-white shadow-sm"
            style={{
              background:
                "linear-gradient(135deg, rgba(148, 163, 253, 1), rgba(196, 181, 253, 1))",
            }}
          >
            NA
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-900">
            NextAdmin
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden items-center gap-6 text-sm text-slate-500 md:flex">
          <button className="font-medium text-slate-900">Dashboard</button>
          <button className="hover:text-slate-900">What&apos;s New</button>
          <button className="hover:text-slate-900">Resources</button>
          <button className="hover:text-slate-900">Account</button>
        </nav>

        {/* Right side placeholder */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-slate-200 to-slate-100" />
        </div>
      </div>
    </header>
  );
}

