// src/components/OutputPreview.tsx
import React from "react";

interface OutputPreviewProps {
  setState: (state: string) => void;
}

const OutputPreview: React.FC<OutputPreviewProps> = ({ setState }) => {
  return (
    <div>
      <h1>Hello World we're in OutputPreview</h1>
      <button
        onClick={() => setState("None")}
        className="mt-4 p-2 bg-blue-500 text-white rounded"
      >
        Next
      </button>
    </div>
  );
};

export default OutputPreview;
