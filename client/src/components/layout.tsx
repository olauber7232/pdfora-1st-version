import { useLocation, Link } from "wouter";
import { Home, BookOpen, Settings } from "lucide-react";
import { useEffect } from "react";
import { useSettingsStore } from "@/hooks/use-store";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, highContrast } = useSettingsStore();

  // Apply theme classes to document root
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Handle Dark Mode
    root.classList.remove("light", "dark");
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }

    // Handle High Contrast
    if (highContrast) {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }
  }, [theme, highContrast]);

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/reader", icon: BookOpen, label: "Reader" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="flex flex-col h-[100dvh] w-full overflow-hidden bg-background">
      {/* Top Header / App Bar */}
      <header className="flex-none h-16 flex items-center px-6 border-b border-border/40 bg-background/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-display font-bold text-xl tracking-tight text-foreground">
            PDFora
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-0">
        {children}
      </main>

      {/* Bottom Navigation (Native App Feel) */}
      <nav className="flex-none glass-panel pb-safe">
        <div className="flex items-center justify-around px-6 py-3 max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div 
                  className={`flex flex-col items-center gap-1 cursor-pointer transition-all duration-300 ${
                    isActive 
                      ? "text-primary scale-110" 
                      : "text-muted-foreground hover:text-foreground hover:scale-105"
                  }`}
                >
                  <div className={`p-2 rounded-2xl transition-colors duration-300 ${isActive ? 'bg-primary/10' : 'bg-transparent'}`}>
                    <item.icon className={`w-6 h-6 ${isActive ? 'fill-primary/20' : ''}`} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <span className={`text-[10px] font-medium transition-all ${isActive ? "opacity-100" : "opacity-0 -translate-y-1 h-0"}`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
