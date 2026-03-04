import { useFileStore, useSettingsStore } from "@/hooks/use-store";
import { 
  FileQuestion, ZoomIn, ZoomOut, Save, Download, 
  Type, Square, Circle, PenTool, Eraser, Move, 
  ChevronLeft, ChevronRight, Layers, Trash2, Loader2
} from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Document, Page, pdfjs } from 'react-pdf';

// Set worker for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

type Tool = 'select' | 'text' | 'rect' | 'circle' | 'draw' | 'erase';

export default function Reader() {
  const { fileUrl, fileName, file, closeFile } = useFileStore();
  const { readingMode } = useSettingsStore();
  const [zoom, setZoom] = useState(100);
  const [activeTool, setActiveTool] = useState<Tool>('select');
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
    setCurrentPage(1);
  }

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
          <Button size="lg" className="rounded-xl shadow-lg shadow-primary/25">
            Go to Home
          </Button>
        </Link>
      </motion.div>
    );
  }

  const tools = [
    { id: 'select', icon: Move, label: 'Select' },
    { id: 'draw', icon: PenTool, label: 'Draw' },
    { id: 'text', icon: Type, label: 'Add Text' },
    { id: 'rect', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'erase', icon: Eraser, label: 'Erase' },
  ];

  return (
    <div className="h-full w-full flex flex-col bg-muted/30 overflow-hidden">
      {/* Reader Toolbar */}
      <div className="h-14 border-b border-border bg-card/80 backdrop-blur-md px-4 flex items-center justify-between shadow-sm z-20 flex-none">
        <div className="flex items-center gap-3 overflow-hidden mr-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg shrink-0">
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="truncate">
            <p className="text-sm font-semibold text-foreground truncate">{fileName}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest flex items-center gap-1">
              <Layers className="w-2 h-2" /> Page {currentPage} of {numPages || '?'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <div className="hidden sm:flex items-center bg-muted/50 rounded-lg p-1 mr-2">
             <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(z => Math.max(50, z - 10))}>
               <ZoomOut className="w-4 h-4" />
             </Button>
             <span className="text-[10px] font-mono w-10 text-center font-bold">{zoom}%</span>
             <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setZoom(z => Math.min(300, z + 10))}>
               <ZoomIn className="w-4 h-4" />
             </Button>
          </div>

          <Button 
            variant={isEditing ? "default" : "outline"} 
            size="sm" 
            className="h-8 gap-2 rounded-lg"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <Save className="w-3.5 h-3.5" /> : <PenTool className="w-3.5 h-3.5" />}
            <span className="hidden xs:inline">{isEditing ? "Save" : "Edit"}</span>
          </Button>

          <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg" title="Download">
            <Download className="w-4 h-4" />
          </Button>

          <div className="w-px h-6 bg-border mx-1 hidden sm:block" />

          <Button 
            variant="destructive" 
            size="sm" 
            className="h-8 rounded-lg"
            onClick={closeFile}
          >
            Close
          </Button>
        </div>
      </div>

      {/* Editor/Tools Floating Bar */}
      <AnimatePresence>
        {isEditing && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-6 top-20 z-30 flex flex-col gap-2 p-2 bg-card/90 backdrop-blur-md border border-border shadow-2xl rounded-2xl"
          >
            {tools.map((tool) => (
              <Tooltip key={tool.id}>
                <TooltipTrigger asChild>
                  <Button
                    variant={activeTool === tool.id ? "primary" : "ghost"}
                    size="icon"
                    className={`h-10 w-10 rounded-xl transition-all ${activeTool === tool.id ? 'shadow-lg shadow-primary/20' : ''}`}
                    onClick={() => setActiveTool(tool.id as Tool)}
                  >
                    <tool.icon className="w-5 h-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  <p>{tool.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
            <div className="h-px bg-border mx-2 my-1" />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-destructive hover:bg-destructive/10">
                  <Trash2 className="w-5 h-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left"><p>Clear All</p></TooltipContent>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PDF Viewer Area */}
      <div className="flex-1 overflow-auto relative p-4 md:p-8 flex justify-center custom-scrollbar scroll-smooth">
        <motion.div 
          layout
          className="w-fit h-fit rounded-2xl overflow-hidden shadow-2xl shadow-black/10 border border-border/50 bg-white dark:bg-zinc-900 relative"
        >
          {/* Mock Editing Layer (Only shown when editing) */}
          {isEditing && (
            <div className="absolute inset-0 z-10 cursor-crosshair bg-primary/5 pointer-events-auto">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary/40 font-display font-bold text-4xl rotate-12 pointer-events-none select-none">
                EDITING MODE ACTIVE
              </div>
            </div>
          )}

          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="p-20 flex flex-col items-center gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm font-medium text-muted-foreground">Loading PDF...</p>
              </div>
            }
            error={
              <div className="p-20 text-center">
                <p className="text-destructive font-medium">Failed to load PDF.</p>
                <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>Retry</Button>
              </div>
            }
          >
            <Page 
              pageNumber={currentPage} 
              scale={zoom / 100} 
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="shadow-xl"
            />
          </Document>
        </motion.div>
      </div>

      {/* Page Navigation Floating Bar */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 px-4 py-2 bg-card/80 backdrop-blur-md border border-border shadow-xl rounded-full">
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 rounded-full"
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage <= 1}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="text-xs font-bold font-mono px-2">
          {currentPage} / {numPages || '?'}
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 rounded-full"
          onClick={() => setCurrentPage(p => Math.min(numPages || p, p + 1))}
          disabled={numPages ? currentPage >= numPages : false}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
