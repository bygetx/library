// src/components/OutputPreview.tsx
import React from "react";
import { useTranslation } from "react-i18next";


interface OutputPreviewProps {
  setState: (state: string) => void;
}

const OutputPreview: React.FC<OutputPreviewProps> = ({ setState }) => {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t("output_preview.Hello_World")}</h1>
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
