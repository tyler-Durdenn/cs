import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Sidebar } from './Sidebar';
import { Breadcrumbs } from './Breadcrumbs';
import { FileList } from './FileList';
import { CreateFolderDialog } from './CreateFolderDialog';
import { RegisterFileTypeDialog } from './RegisterFileTypeDialog';
import { UploadFileDialog } from './UploadFileDialog';

export const FileManager: React.FC = () => {
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showRegisterFileType, setShowRegisterFileType] = useState(false);
  const [showUploadFile, setShowUploadFile] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Toast />

      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <i className="pi pi-database text-3xl text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-800">File Manager</h1>
          </div>
          <div className="flex gap-2">
            <Button
              label="Register File Type"
              icon="pi pi-plus-circle"
              onClick={() => setShowRegisterFileType(true)}
              className="p-button-outlined"
            />
            <Button
              label="New Folder"
              icon="pi pi-folder-plus"
              onClick={() => setShowCreateFolder(true)}
              severity="secondary"
            />
            <Button
              label="Upload File"
              icon="pi pi-upload"
              onClick={() => setShowUploadFile(true)}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 p-4 overflow-y-auto bg-white border-r">
          <Sidebar />
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <Breadcrumbs />
          <FileList />
        </div>
      </div>

      <CreateFolderDialog
        visible={showCreateFolder}
        onHide={() => setShowCreateFolder(false)}
        onSuccess={() => {}}
      />

      <RegisterFileTypeDialog
        visible={showRegisterFileType}
        onHide={() => setShowRegisterFileType(false)}
        onSuccess={() => {}}
      />

      <UploadFileDialog
        visible={showUploadFile}
        onHide={() => setShowUploadFile(false)}
        onSuccess={() => {}}
      />
    </div>
  );
};
