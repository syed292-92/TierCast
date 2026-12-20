import { useState } from 'react';
import Versions from './components/Versions';


function App(): React.JSX.Element {
  const [paragraphs, setParagraphs] = useState<string[]>([]);

  const sendIPC = (channel: string, payload?: unknown): void => {
    window.electron.ipcRenderer.send(channel, payload);
  };

  const spawnP = (): void => {
    setParagraphs((prev) => [...prev, `Paragraph #${prev.length + 1}`]);
    sendIPC('list:operation_result', 'Paragraph Added');
  };

  const clearL = (): void => {
    setParagraphs([]);
    sendIPC('list:operation_result', 'List Cleared');
  };

  const shuffleL = (): void => {
    if (paragraphs.length > 1) {
      const n = paragraphs.length;
      const shuffled: string[] = new Array(n);
      const used = new Set<number>();

      for (let i = 0; i < n; i++) {
        let currIndex = Math.floor(Math.random() * n);

        while (used.has(currIndex)) {
          currIndex = (currIndex + 1) % n;
        }

        used.add(currIndex);
        shuffled[currIndex] = paragraphs[i];
      }
      setParagraphs(shuffled);
      sendIPC('list:operation_result', 'List Shuffled');
    }
  };

  const openWindow = (): void => {
    sendIPC('window:create');
  };

  const closeWindow = (): void => {
    sendIPC('window:close');
  };

  return (
    <div className="app">
      <div className="main">
        <div className="paragraphList">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <div className="buttonsBar">
          <button onClick={clearL}>Clear List!</button>
          <button onClick={shuffleL}>Shuffle List!</button>
          <button onClick={spawnP}>Spawn Para</button>
          <button onClick={openWindow}>OpenWindow!</button>
          <button onClick={closeWindow}>CloseWindow!</button>
        </div>
      </div>

      <aside className="settings">
        <h2>Settings</h2>
        <Versions />
      </aside>
    </div>
  );
}

export default App;