import React from "react";
import { TFunction } from "i18next";

interface OutputPreviewProps {
  setState: (state: string) => void;
  t: TFunction;
}

const OutputPreview: React.FC<OutputPreviewProps> = ({ setState, t }) => {
  return (
    <div>
      <h1>{t("output_preview.hello_world")}</h1>

      {/* Optional preview content */}
      <div className="mt-4">
        <p>{t("output_preview.optional_message")}</p>
        {/* You can dynamically populate the preview content here */}
      </div>

      <button
        onClick={() => setState("None")}
        className="mt-4 p-2 bg-blue-500 text-white rounded"
        aria-label={t("output_preview.next_button_aria_label")}
      >
        {t("next")}
      </button>
    </div>
  );
};

export default OutputPreview;
