import React, { useState, useRef } from 'react';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { FileUpload, FileUploadSelectEvent } from 'primereact/fileupload';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useFileManager } from '../context/FileManagerContext';
import { FileItem } from '../types';

interface UploadFileDialogProps {
  visible: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

export const UploadFileDialog: React.FC<UploadFileDialogProps> = ({
  visible,
  onHide,
  onSuccess,
}) => {
  const [selectedFileType, setSelectedFileType] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [metadataValues, setMetadataValues] = useState<Record<string, any>>({});
  const { fileTypes, currentPath, addFile } = useFileManager();
  const toast = useRef<Toast>(null);
  const fileUploadRef = useRef<FileUpload>(null);

  const selectedFileTypeObj = fileTypes.find((ft) => ft.file_type === selectedFileType);

  const handleFileSelect = (e: FileUploadSelectEvent) => {
    if (e.files && e.files.length > 0) {
      setSelectedFile(e.files[0]);
    }
  };

  const handleMetadataChange = (fieldName: string, value: any) => {
    setMetadataValues((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  const handleUpload = () => {
    if (!selectedFileType) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Please select a file type',
        life: 3000,
      });
      return;
    }

    if (!selectedFile) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Please select a file to upload',
        life: 3000,
      });
      return;
    }

    const newFile: FileItem = {
      id: crypto.randomUUID(),
      name: selectedFile.name,
      file_type: selectedFileType,
      folder_path: currentPath,
      file_url: URL.createObjectURL(selectedFile),
      metadata_value: metadataValues,
      file_size: selectedFile.size,
      mime_type: selectedFile.type || 'application/octet-stream',
      created_at: new Date().toISOString(),
    };

    addFile(newFile);

    toast.current?.show({
      severity: 'success',
      summary: 'Success',
      detail: `File "${selectedFile.name}" uploaded successfully`,
      life: 3000,
    });

    setSelectedFileType(null);
    setSelectedFile(null);
    setMetadataValues({});
    fileUploadRef.current?.clear();
    onSuccess();
    onHide();
  };

  const footer = (
    <div>
      <Button label="Cancel" icon="pi pi-times" onClick={onHide} className="p-button-text" />
      <Button label="Upload" icon="pi pi-upload" onClick={handleUpload} autoFocus />
    </div>
  );

  const renderMetadataFields = () => {
    if (!selectedFileTypeObj) return null;

    const schema = selectedFileTypeObj.metadata_schema;

    return Object.entries(schema).map(([fieldName, fieldType]) => (
      <div key={fieldName} className="flex flex-col gap-2">
        <label htmlFor={fieldName} className="font-semibold capitalize">
          {fieldName.replace(/_/g, ' ')} ({String(fieldType)})
        </label>
        <InputText
          id={fieldName}
          value={metadataValues[fieldName] || ''}
          onChange={(e) => handleMetadataChange(fieldName, e.target.value)}
          placeholder={`Enter ${fieldName}`}
        />
      </div>
    ));
  };

  return (
    <>
      <Toast ref={toast} />
      <Dialog
        header="Upload File"
        visible={visible}
        style={{ width: '550px' }}
        footer={footer}
        onHide={onHide}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="fileType" className="font-semibold">
              File Type
            </label>
            <Dropdown
              id="fileType"
              value={selectedFileType}
              options={fileTypes.map((ft) => ({ label: ft.file_type, value: ft.file_type }))}
              onChange={(e) => {
                setSelectedFileType(e.value);
                setMetadataValues({});
              }}
              placeholder="Select a file type"
              className="w-full"
            />
          </div>

          {selectedFileType && selectedFileTypeObj && (
            <>
              <div className="border-t pt-4">
                <h4 className="font-semibold mb-3">Metadata Fields</h4>
                <div className="flex flex-col gap-4">
                  {renderMetadataFields()}
                </div>
              </div>
            </>
          )}

          <div className="flex flex-col gap-2">
            <label className="font-semibold">File</label>
            <FileUpload
              ref={fileUploadRef}
              mode="basic"
              name="file"
              accept="*"
              maxFileSize={100000000}
              onSelect={handleFileSelect}
              auto={false}
              chooseLabel="Choose File"
            />
            {selectedFile && (
              <small className="text-gray-600">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
              </small>
            )}
          </div>

          <div className="text-sm text-gray-600">
            Upload location: {currentPath}
          </div>
        </div>
      </Dialog>
    </>
  );
};
