import React from 'react';
import { BreadCrumb } from 'primereact/breadcrumb';
import { MenuItem } from 'primereact/menuitem';
import { useFileManager } from '../context/FileManagerContext';

export const Breadcrumbs: React.FC = () => {
  const { currentPath, setCurrentPath } = useFileManager();

  const pathSegments = currentPath.split('/').filter(Boolean);

  const items: MenuItem[] = pathSegments.map((segment, index) => {
    const path = '/' + pathSegments.slice(0, index + 1).join('/');
    return {
      label: segment,
      command: () => setCurrentPath(path),
    };
  });

  const home: MenuItem = {
    icon: 'pi pi-home',
    command: () => setCurrentPath('/'),
  };

  return (
    <div className="mb-4">
      <BreadCrumb model={items} home={home} />
    </div>
  );
};
