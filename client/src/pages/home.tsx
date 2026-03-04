import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { FileUp, FileText, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useFileStore } from "@/hooks/use-store";

export default function Home() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [, setLocation] = useLocation();
  const { openFile, fileName } = useFileStore();
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      openFile(file);
      setLocation("/reader");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === "application/pdf") {
      openFile(file);
      setLocation("/reader");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full w-full max-w-4xl mx-auto p-6 flex flex-col"
    >
      <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full gap-8">
        
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 flex justify-center"
          >
            <img 
              src="/logo.jpg" 
              alt="PDFora Logo" 
              className="w-24 h-24 object-contain rounded-2xl shadow-xl shadow-primary/10"
            />
          </motion.div>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Smart PDF Editor</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-foreground leading-tight">
            Read and edit PDFs <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              like a pro.
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            A lightning-fast, purely local PDF experience. Your files never leave your device.
          </p>
        </div>

        {/* Upload Zone */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div 
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`
              relative overflow-hidden group cursor-pointer
              p-10 rounded-3xl border-2 border-dashed transition-all duration-300
              flex flex-col items-center justify-center gap-6 text-center
              ${isDragging 
                ? 'border-primary bg-primary/5 scale-[1.02]' 
                : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50 hover:shadow-xl hover:shadow-primary/5'
              }
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card pointer-events-none opacity-50" />
            
            <div className={`
              w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-500
              ${isDragging ? 'bg-primary text-primary-foreground scale-110' : 'bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground'}
            `}>
              <FileUp className="w-10 h-10" />
            </div>
            
            <div className="space-y-1 relative z-10">
              <h3 className="text-xl font-bold text-foreground">
                Tap to open a PDF
              </h3>
              <p className="text-sm text-muted-foreground">
                or drag and drop it here
              </p>
            </div>

            <input 
              type="file" 
              accept="application/pdf"
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>
        </motion.div>

        {/* Recent File Stub (If file exists in memory) */}
        {fileName && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setLocation("/reader")}
            className="mt-4 bg-card border border-border p-4 rounded-2xl flex items-center gap-4 cursor-pointer hover:shadow-lg hover:border-primary/30 transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Continue Reading</p>
              <p className="text-foreground font-medium truncate">{fileName}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <ChevronRight className="w-4 h-4" />
            </div>
          </motion.div>
        )}

      </div>
    </motion.div>
  );
}
