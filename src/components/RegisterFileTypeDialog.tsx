import React, { useState, useRef } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useFileManager } from '../context/FileManagerContext';
import { FileType } from '../types';

interface RegisterFileTypeDialogProps {
  visible: boolean;
  onHide: () => void;
  onSuccess: () => void;
}

export const RegisterFileTypeDialog: React.FC<RegisterFileTypeDialogProps> = ({
  visible,
  onHide,
  onSuccess,
}) => {
  const [fileType, setFileType] = useState('');
  const [metadataSchema, setMetadataSchema] = useState('{\n  "field1": "string",\n  "field2": "number"\n}');
  const { addFileType } = useFileManager();
  const toast = useRef<Toast>(null);

  const handleRegister = () => {
    if (!fileType.trim()) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'File type name is required',
        life: 3000,
      });
      return;
    }

    try {
      const schema = JSON.parse(metadataSchema);

      const newFileType: FileType = {
        id: crypto.randomUUID(),
        file_type: fileType.trim(),
        metadata_schema: schema,
        created_at: new Date().toISOString(),
      };

      addFileType(newFileType);

      toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: `File type "${fileType}" registered successfully`,
        life: 3000,
      });

      setFileType('');
      setMetadataSchema('{\n  "field1": "string",\n  "field2": "number"\n}');
      onSuccess();
      onHide();
    } catch (error) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: 'Invalid JSON schema',
        life: 3000,
      });
    }
  };

  const footer = (
    <div>
      <Button label="Cancel" icon="pi pi-times" onClick={onHide} className="p-button-text" />
      <Button label="Register" icon="pi pi-check" onClick={handleRegister} autoFocus />
    </div>
  );

  return (
    <>
      <Toast ref={toast} />
      <Dialog
        header="Register File Type"
        visible={visible}
        style={{ width: '550px' }}
        footer={footer}
        onHide={onHide}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="fileType" className="font-semibold">
              File Type Name
            </label>
            <InputText
              id="fileType"
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              placeholder="e.g., invoice, contract, report"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="metadataSchema" className="font-semibold">
              Metadata Schema (JSON)
            </label>
            <InputTextarea
              id="metadataSchema"
              value={metadataSchema}
              onChange={(e) => setMetadataSchema(e.target.value)}
              rows={10}
              className="font-mono text-sm"
              placeholder='{"field1": "string", "field2": "number"}'
            />
            <small className="text-gray-600">
              Define the metadata fields as key-value pairs. Example: {'"fieldName": "string"'}
            </small>
          </div>
        </div>
      </Dialog>
    </>
  );
};
