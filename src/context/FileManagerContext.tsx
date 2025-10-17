import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FileType, FileItem, Folder } from '../types';

interface FileManagerContextType {
  fileTypes: FileType[];
  files: FileItem[];
  folders: Folder[];
  currentPath: string;
  setCurrentPath: (path: string) => void;
  addFileType: (fileType: FileType) => void;
  addFile: (file: FileItem) => void;
  addFolder: (folder: Folder) => void;
  getFilesByPath: (path: string) => FileItem[];
  getFoldersByPath: (path: string) => Folder[];
}

const FileManagerContext = createContext<FileManagerContextType | undefined>(undefined);

export const FileManagerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [fileTypes, setFileTypes] = useState<FileType[]>([]);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: 'root',
      name: 'Root',
      path: '/',
      parent_path: null,
      created_at: new Date().toISOString(),
    },
  ]);
  const [currentPath, setCurrentPath] = useState<string>('/');

  const addFileType = (fileType: FileType) => {
    setFileTypes((prev) => [...prev, fileType]);
  };

  const addFile = (file: FileItem) => {
    setFiles((prev) => [...prev, file]);
  };

  const addFolder = (folder: Folder) => {
    setFolders((prev) => [...prev, folder]);
  };

  const getFilesByPath = (path: string): FileItem[] => {
    return files.filter((file) => file.folder_path === path);
  };

  const getFoldersByPath = (path: string): Folder[] => {
    return folders.filter((folder) => folder.parent_path === path);
  };

  return (
    <FileManagerContext.Provider
      value={{
        fileTypes,
        files,
        folders,
        currentPath,
        setCurrentPath,
        addFileType,
        addFile,
        addFolder,
        getFilesByPath,
        getFoldersByPath,
      }}
    >
      {children}
    </FileManagerContext.Provider>
  );
};

export const useFileManager = () => {
  const context = useContext(FileManagerContext);
  if (context === undefined) {
    throw new Error('useFileManager must be used within a FileManagerProvider');
  }
  return context;
};
