export interface FileType {
  id: string;
  file_type: string;
  metadata_schema: Record<string, any>;
  created_at: string;
}

export interface FileItem {
  id: string;
  name: string;
  file_type: string;
  folder_path: string;
  file_url: string;
  metadata_value: Record<string, any>;
  file_size: number;
  mime_type: string;
  created_at: string;
}

export interface Folder {
  id: string;
  name: string;
  path: string;
  parent_path: string | null;
  created_at: string;
}
