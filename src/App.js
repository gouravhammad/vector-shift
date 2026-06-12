import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { APP_CONFIG } from './constants/app';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-logo">
          <div className="app-logo-icon">{APP_CONFIG.logoInitials}</div>
          <span className="app-logo-text">{APP_CONFIG.name}</span>
        </div>
        <span className="app-tagline">{APP_CONFIG.tagline}</span>
      </header>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
