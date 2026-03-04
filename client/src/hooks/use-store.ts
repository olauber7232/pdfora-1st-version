import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// --- FILE STORE (Memory Only) ---
// We don't persist files to localStorage because they can be large 
// and we want to keep it a pure, lightweight frontend.
interface FileState {
  currentFile: File | null;
  file: File | null;
  fileUrl: string | null;
  fileName: string | null;
  openFile: (file: File) => void;
  closeFile: () => void;
}

export const useFileStore = create<FileState>((set, get) => ({
  currentFile: null,
  file: null,
  fileUrl: null,
  fileName: null,
  openFile: (file: File) => {
    // Revoke old URL to prevent memory leaks
    const currentUrl = get().fileUrl;
    if (currentUrl) {
      URL.revokeObjectURL(currentUrl);
    }
    
    const newUrl = URL.createObjectURL(file);
    set({
      currentFile: file,
      file: file,
      fileUrl: newUrl,
      fileName: file.name,
    });
  },
  closeFile: () => {
    const currentUrl = get().fileUrl;
    if (currentUrl) {
      URL.revokeObjectURL(currentUrl);
    }
    set({
      currentFile: null,
      fileUrl: null,
      fileName: null,
    });
  },
}));

// --- SETTINGS STORE (Persisted) ---
interface SettingsState {
  theme: 'light' | 'dark' | 'system';
  readingMode: 'continuous' | 'single';
  highContrast: boolean;
  autoSave: boolean;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setReadingMode: (mode: 'continuous' | 'single') => void;
  setHighContrast: (enabled: boolean) => void;
  setAutoSave: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      readingMode: 'continuous',
      highContrast: false,
      autoSave: true,
      setTheme: (theme) => set({ theme }),
      setReadingMode: (readingMode) => set({ readingMode }),
      setHighContrast: (highContrast) => set({ highContrast }),
      setAutoSave: (autoSave) => set({ autoSave }),
    }),
    {
      name: 'pdfora-settings',
    }
  )
);
