import React from 'react';
import { Card } from 'primereact/card';
import { useFileManager } from '../context/FileManagerContext';

export const Sidebar: React.FC = () => {
  const { folders, currentPath, setCurrentPath } = useFileManager();

  const renderFolderTree = (parentPath: string | null, level: number = 0) => {
    const childFolders = folders.filter((f) => f.parent_path === parentPath);

    return childFolders.map((folder) => (
      <div key={folder.id}>
        <div
          className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-blue-50 transition-colors ${
            currentPath === folder.path ? 'bg-blue-100 font-semibold' : ''
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={() => setCurrentPath(folder.path)}
        >
          <i className="pi pi-folder text-yellow-500" />
          <span>{folder.name}</span>
        </div>
        {renderFolderTree(folder.path, level + 1)}
      </div>
    ));
  };

  return (
    <Card className="h-full shadow-md">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b">
        <i className="pi pi-folder-open text-2xl text-blue-600" />
        <h2 className="text-xl font-bold">Folders</h2>
      </div>
      <div className="flex flex-col gap-1">
        {renderFolderTree(null)}
      </div>
    </Card>
  );
};
