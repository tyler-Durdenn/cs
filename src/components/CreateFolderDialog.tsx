import React, { useState } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { useFileManager } from '../context/FileManagerContext';
import { Folder } from '../types';

interface CreateFolderDialogProps {
  visible: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

export const CreateFolderDialog: React.FC<CreateFolderDialogProps> = ({
  visible,
  onHide,
  onSuccess,
}) => {
  const [folderName, setFolderName] = useState('');
  const { currentPath, addFolder } = useFileManager();

  const handleCreate = () => {
    if (!folderName.trim()) return;

    const newPath = currentPath === '/'
      ? `/${folderName}`
      : `${currentPath}/${folderName}`;

    const newFolder: Folder = {
      id: crypto.randomUUID(),
      name: folderName,
      path: newPath,
      parent_path: currentPath,
      created_at: new Date().toISOString(),
    };

    addFolder(newFolder);
    setFolderName('');
    onSuccess();
    onHide();
  };

  const footer = (
    <div>
      <Button label="Cancel" icon="pi pi-times" onClick={onHide} className="p-button-text" />
      <Button label="Create" icon="pi pi-check" onClick={handleCreate} autoFocus />
    </div>
  );

  return (
    <Dialog
      header="Create New Folder"
      visible={visible}
      style={{ width: '450px' }}
      footer={footer}
      onHide={onHide}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="folderName" className="font-semibold">
            Folder Name
          </label>
          <InputText
            id="folderName"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            placeholder="Enter folder name"
          />
        </div>
        <div className="text-sm text-gray-600">
          Current location: {currentPath}
        </div>
      </div>
    </Dialog>
  );
};
