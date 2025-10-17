import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Card } from 'primereact/card';
import { Tag } from 'primereact/tag';
import { useFileManager } from '../context/FileManagerContext';
import { FileItem, Folder } from '../types';

interface ListItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  file_type?: string;
  size?: string;
  created_at: string;
  metadata?: Record<string, any>;
  item: FileItem | Folder;
}

export const FileList: React.FC = () => {
  const { currentPath, getFilesByPath, getFoldersByPath, setCurrentPath } = useFileManager();

  const folders = getFoldersByPath(currentPath);
  const files = getFilesByPath(currentPath);

  const items: ListItem[] = [
    ...folders.map((folder) => ({
      id: folder.id,
      name: folder.name,
      type: 'folder' as const,
      created_at: folder.created_at,
      item: folder,
    })),
    ...files.map((file) => ({
      id: file.id,
      name: file.name,
      type: 'file' as const,
      file_type: file.file_type,
      size: `${(file.file_size / 1024).toFixed(2)} KB`,
      created_at: file.created_at,
      metadata: file.metadata_value,
      item: file,
    })),
  ];

  const nameBodyTemplate = (rowData: ListItem) => {
    return (
      <div
        className="flex items-center gap-2 cursor-pointer hover:text-blue-600"
        onClick={() => {
          if (rowData.type === 'folder') {
            const folder = rowData.item as Folder;
            setCurrentPath(folder.path);
          }
        }}
      >
        <i className={`pi ${rowData.type === 'folder' ? 'pi-folder text-yellow-500' : 'pi-file text-blue-500'} text-xl`} />
        <span className="font-semibold">{rowData.name}</span>
      </div>
    );
  };

  const typeBodyTemplate = (rowData: ListItem) => {
    return rowData.type === 'folder' ? (
      <Tag value="Folder" severity="warning" />
    ) : (
      <Tag value={rowData.file_type || 'File'} severity="info" />
    );
  };

  const dateBodyTemplate = (rowData: ListItem) => {
    const date = new Date(rowData.created_at);
    return date.toLocaleString();
  };

  const metadataBodyTemplate = (rowData: ListItem) => {
    if (rowData.type === 'folder' || !rowData.metadata) {
      return <span className="text-gray-400">-</span>;
    }

    return (
      <div className="text-sm">
        {Object.entries(rowData.metadata).map(([key, value]) => (
          <div key={key} className="text-gray-600">
            <span className="font-semibold">{key}:</span> {String(value)}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className="shadow-md">
      <DataTable
        value={items}
        paginator
        rows={10}
        emptyMessage="No files or folders in this location"
        className="text-sm"
      >
        <Column field="name" header="Name" body={nameBodyTemplate} sortable />
        <Column field="type" header="Type" body={typeBodyTemplate} sortable style={{ width: '150px' }} />
        <Column field="size" header="Size" sortable style={{ width: '120px' }} />
        <Column field="created_at" header="Date Created" body={dateBodyTemplate} sortable style={{ width: '180px' }} />
        <Column field="metadata" header="Metadata" body={metadataBodyTemplate} style={{ width: '250px' }} />
      </DataTable>
    </Card>
  );
};
