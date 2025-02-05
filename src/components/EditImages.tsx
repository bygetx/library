import { TFunction } from "i18next";
import React, { useState } from "react";

interface EditImagesProps {
  setState: (state: string) => void;
  t: TFunction;
}

const EditImages: React.FC<EditImagesProps> = ({ setState, t }) => {
  const [includeCroppedImages, setIncludeCroppedImages] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false); // Track download status

  const handleDownload = async () => {
    const pdfFilePath = localStorage.getItem("pdf_file");
    const imagesFolderPath = localStorage.getItem("images_folder");

    if (!pdfFilePath) {
      alert(t("no_file_path_available_in_localStorage"));
      return;
    }

    try {
      setIsDownloading(true); // Start loading state
      const response = await fetch("http://localhost:3000/download-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdfBookPath: pdfFilePath,
          imagesFolderPath: imagesFolderPath,
          includeCroppedImages: includeCroppedImages,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const contentType = response.headers.get("Content-Type");
        let filename = "downloaded_file";

        if (contentType === "application/pdf") {
          filename += ".pdf";
        } else if (contentType === "application/zip") {
          filename = "downloaded_files.zip";
        }

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        alert(t("download_error"));
        console.error("Error downloading the file");
      }
    } catch (error) {
      alert(t("download_error"));
      console.error("Error:", error);
    } finally {
      setIsDownloading(false); // End loading state
    }
  };

  return (
    <div>
      <div>
        <input
          type="checkbox"
          id="includeCroppedImages"
          checked={includeCroppedImages}
          onChange={() => setIncludeCroppedImages(!includeCroppedImages)}
        />
        <label htmlFor="includeCroppedImages">
          {t("include_cropped_images")}
        </label>
      </div>

      <button
        onClick={() => setState("Edited")}
        className="mt-4 p-2 bg-blue-500 text-white rounded"
      >
        {t("next")}
      </button>

      <button
        onClick={handleDownload}
        disabled={isDownloading} // Disable while downloading
        className={`mt-2 p-2 rounded ${
          isDownloading ? "bg-gray-400" : "bg-green-500"
        }`}
      >
        {isDownloading ? t("downloading") : t("download_file")}
      </button>
    </div>
  );
};

export default EditImages;
