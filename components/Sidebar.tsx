import Link from "next/link";

const navItems = [
  { label: "Overview", icon: "🏠" },
  { label: "Apps", icon: "🧩" },
  { label: "Edit Data", icon: "💳" },
  { label: "Settings", icon: "⚙️" },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 border-r border-slate-200 bg-white/70 px-4 py-6 md:flex md:flex-col">
      {/* Organization selector */}

      {/* Primary CTA */}
      <button
        className="mb-6 flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
        style={{
          background:
            "linear-gradient(135deg, rgba(129, 140, 248, 1), rgba(196, 181, 253, 1))",
        }}
      >
        Launch an App
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.label === "Edit Data" ? "/edit-data" : "/"}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

