// src/App.tsx
import React, { useEffect, useState } from "react";
import UploadFolder from "./components/UploadFolder";
import EditImages from "./components/EditImages";
import OutputPreview from "./components/OutputPreview";

const getInitialState = (): string => {
  return localStorage.getItem("state") || "None";
};

const NavBar: React.FC<{
  state: string;
  setState: (state: string) => void;
}> = ({ state, setState }) => {
  return (
    <nav className="flex gap-4 p-2 bg-gray-200 rounded-md">
      <button
        onClick={() => setState("None")}
        className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600"
      >
        Upload Folder
      </button>
      <button
        onClick={() => state !== "None" && setState("Uploaded")}
        className={`px-3 py-1 rounded-md ${
          state !== "None"
            ? "bg-green-500 hover:bg-green-600 text-white"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
        disabled={state === "None"}
      >
        Edit Images
      </button>
      <button
        onClick={() => state === "Edited" && setState("Edited")}
        className={`px-3 py-1 rounded-md ${
          state === "Edited"
            ? "bg-purple-500 hover:bg-purple-600 text-white"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
        disabled={state !== "Edited"}
      >
        Output Preview
      </button>
    </nav>
  );
};

const App: React.FC = () => {
  const [state, setState] = useState<string>(getInitialState);

  useEffect(() => {
    localStorage.setItem("state", state);
  }, [state]);

  return (
    <div className="p-4">
      <NavBar state={state} setState={setState} />
      <div className="mt-4">
        {state === "None" && <UploadFolder setState={setState} />}
        {state === "Uploaded" && <EditImages setState={setState} />}
        {state === "Edited" && <OutputPreview setState={setState} />}
      </div>
    </div>
  );
};

export default App;
