import { useSettingsStore } from "@/hooks/use-store";
import { motion } from "framer-motion";
import { 
  Moon, 
  Sun, 
  Monitor, 
  Eye, 
  Save, 
  BookOpen, 
  ExternalLink,
  Shield,
  FileText
} from "lucide-react";
import { Switch } from "@/components/ui/switch";

export default function Settings() {
  const { 
    theme, setTheme, 
    readingMode, setReadingMode,
    highContrast, setHighContrast,
    autoSave, setAutoSave
  } = useSettingsStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="h-full w-full max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 overflow-y-auto custom-scrollbar">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-8 pb-12"
      >
        <div>
          <h2 className="text-3xl font-display font-bold text-foreground">Settings</h2>
          <p className="text-muted-foreground mt-1">Customize your reading experience.</p>
        </div>

        {/* Appearance Section */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h3 className="text-sm font-semibold text-primary uppercase tracking-widest pl-2">Appearance</h3>
          
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            
            {/* Theme Selector */}
            <div className="p-4 sm:p-5 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-medium text-foreground">Theme Preference</p>
                <p className="text-sm text-muted-foreground">Select your interface color scheme.</p>
              </div>
              <div className="flex bg-muted rounded-xl p-1 shrink-0">
                <button
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${theme === 'light' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Sun className="w-4 h-4" /> Light
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${theme === 'dark' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Moon className="w-4 h-4" /> Dark
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${theme === 'system' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Monitor className="w-4 h-4" /> System
                </button>
              </div>
            </div>

            {/* High Contrast Toggle */}
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">High Contrast Mode</p>
                  <p className="text-sm text-muted-foreground">Increase text and border visibility.</p>
                </div>
              </div>
              <Switch 
                checked={highContrast} 
                onCheckedChange={setHighContrast}
              />
            </div>
          </div>
        </motion.section>

        {/* Reader Preferences */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h3 className="text-sm font-semibold text-primary uppercase tracking-widest pl-2">Reader Engine</h3>
          
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            
            {/* Reading Mode */}
            <div className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Continuous Scroll</p>
                  <p className="text-sm text-muted-foreground">Scroll smoothly between pages.</p>
                </div>
              </div>
              <Switch 
                checked={readingMode === 'continuous'} 
                onCheckedChange={(checked) => setReadingMode(checked ? 'continuous' : 'single')}
              />
            </div>

            {/* Auto Save */}
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
                  <Save className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Auto-Save Edits</p>
                  <p className="text-sm text-muted-foreground">Automatically save annotations locally.</p>
                </div>
              </div>
              <Switch 
                checked={autoSave} 
                onCheckedChange={setAutoSave}
              />
            </div>
          </div>
        </motion.section>

        {/* About & Legal */}
        <motion.section variants={itemVariants} className="space-y-4">
          <h3 className="text-sm font-semibold text-primary uppercase tracking-widest pl-2">About</h3>
          
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <a 
              href="https://amanmeenajamwaramgarh2006-maker.github.io/PDFora-Mobile/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 sm:p-5 border-b border-border flex items-center justify-between gap-4 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">Privacy Policy</p>
                  <p className="text-sm text-muted-foreground">Read how we protect your data.</p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            <a 
              href="https://amanmeenajamwaramgarh2006-maker.github.io/PDFora-Terms-And-Conditions/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-muted/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">Terms & Conditions</p>
                  <p className="text-sm text-muted-foreground">Rules and guidelines for using PDFora.</p>
                </div>
              </div>
              <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
          
          <div className="text-center pt-6 pb-2">
            <p className="text-xs text-muted-foreground font-medium">PDFora Mobile v1.0.0</p>
            <p className="text-[10px] text-muted-foreground mt-1">Made with precision and care.</p>
          </div>
        </motion.section>

      </motion.div>
    </div>
  );
}
