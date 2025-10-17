import { FileManagerProvider } from './context/FileManagerContext';
import { FileManager } from './components/FileManager';

function App() {
  return (
    <FileManagerProvider>
      <FileManager />
    </FileManagerProvider>
  );
}

export default App;
