import { useCallback, useEffect, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import "@excalidraw/excalidraw/index.css";

const STORAGE_KEY = "excalidraw-board:scene";

// Load the assets (fonts, icons) from a CDN so they resolve regardless of the
// GitHub Pages base path.
if (typeof window !== "undefined") {
  window.EXCALIDRAW_ASSET_PATH = "https://unpkg.com/@excalidraw/excalidraw@0.18.1/dist/prod/";
}

function loadScene() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    // collaborators must be a Map; drop the persisted (serialized) value.
    if (data.appState) delete data.appState.collaborators;
    return data;
  } catch {
    return null;
  }
}

export default function App() {
  const [initialData] = useState(loadScene);

  const onChange = useCallback((elements, appState, files) => {
    // Persist only what we need to restore the scene.
    const { collaborators, ...persistableAppState } = appState;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ elements, appState: persistableAppState, files }),
      );
    } catch {
      // Quota exceeded or storage unavailable — ignore, drawing still works.
    }
  }, []);

  // Debounce saves so we don't write on every pointer move.
  const [save, setSave] = useState(null);
  useEffect(() => {
    let timer;
    setSave(() => (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => onChange(...args), 300);
    });
    return () => clearTimeout(timer);
  }, [onChange]);

  return (
    <div className="excalidraw-wrapper">
      <Excalidraw
        initialData={initialData}
        onChange={save ?? onChange}
        UIOptions={{ canvasActions: { loadScene: true, export: { saveFileToDisk: true } } }}
      />
    </div>
  );
}
