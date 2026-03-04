import { useFileStore, useSettingsStore } from "@/hooks/use-store";
import { FileQuestion, Maximize, ZoomIn, ZoomOut, Save } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Reader() {
  const { fileUrl, fileName, closeFile } = useFileStore();
  const { readingMode } = useSettingsStore();
  const [zoom, setZoom] = useState(100);

  if (!fileUrl) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full w-full flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <FileQuestion className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-display font-bold text-foreground mb-2">No PDF Opened</h2>
        <p className="text-muted-foreground mb-8 max-w-xs">
          You haven't selected a PDF yet. Head back home to open a file.
        </p>
        <Link href="/">
          <div className="px-8 py-4 rounded-xl font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
            Go to Home
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col bg-muted/30">
      {/* Reader Toolbar */}
      <div className="h-14 border-b border-border bg-card/80 backdrop-blur-sm px-4 flex items-center justify-between shadow-sm z-10 flex-none">
        <div className="truncate pr-4 flex-1">
          <p className="text-sm font-semibold text-foreground truncate">{fileName}</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{readingMode} Mode</p>
        </div>
        
        <div className="flex items-center gap-1 md:gap-2">
          <button 
            onClick={() => setZoom(z => Math.max(50, z - 10))}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono w-12 text-center text-muted-foreground">{zoom}%</span>
          <button 
            onClick={() => setZoom(z => Math.min(200, z + 10))}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-border mx-1" />
          <button 
            className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
            title="Save changes (Mock)"
          >
            <Save className="w-4 h-4" />
          </button>
          <button 
            onClick={closeFile}
            className="ml-2 text-xs font-semibold px-3 py-1.5 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* PDF Viewer Area */}
      <div className="flex-1 overflow-auto relative p-2 sm:p-4 md:p-8 flex justify-center custom-scrollbar">
        {/* We use an object tag wrapped in a div for zoom scaling. 
            Native PDF viewer handled by the browser. */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-5xl h-full rounded-xl overflow-hidden shadow-2xl shadow-black/10 border border-border/50 bg-white"
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
        >
          <object
            data={`${fileUrl}#view=FitH&toolbar=0&navpanes=0`}
            type="application/pdf"
            className="w-full h-full"
          >
            <p className="p-8 text-center text-muted-foreground">
              Your browser does not support PDFs. 
              <a href={fileUrl} className="text-primary underline ml-1">Download the PDF</a>.
            </p>
          </object>
        </motion.div>
      </div>
    </div>
  );
}
