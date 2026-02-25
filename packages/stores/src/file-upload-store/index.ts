import { create } from 'zustand';

interface FileUploadState {
  setIsFileUploading: (isFileUploading: boolean) => void;
  isFileUploading: boolean;
}

export const useFileUploadStore = create<FileUploadState>()((set) => ({
  setIsFileUploading: (isFileUploading) => set({ isFileUploading }),
  isFileUploading: false,
}));
