import { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import React, { useState } from "react";

interface EditImagesProps {
  setState: (state: string) => void;
  filename: string;
  t: TFunction;
}

const EditImages: React.FC<EditImagesProps> = ({ setState, filename, t }) => {
  const [includeCroppedImages, setIncludeCroppedImages] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { i18n } = useTranslation();

  const handleDownload = async () => {
    const pdfFilePath = localStorage.getItem("pdf_file");
    const imagesFolderPath = localStorage.getItem("images_folder");
    
    if (!pdfFilePath) {
      alert(t("no_file_path_available_in_localStorage"));
      return;
    }

    try {
      setIsDownloading(true);
      const response = await fetch("http://localhost:3000/download-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdfBookPath: pdfFilePath,
          imagesFolderPath: imagesFolderPath,
          includeCroppedImages: includeCroppedImages,
          language: i18n.language,
          filename: filename,
        }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const contentType = response.headers.get("Content-Type");

        if (contentType === "application/pdf") {
          filename += ".pdf";
        } else if (contentType === "application/zip") {
          filename += ".zip";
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
      setIsDownloading(false);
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
        onClick={() => /*setState("Edited")*/ setState("None")}
        className="mt-4 p-2 bg-blue-500 text-white rounded"
      >
        {t("produce_another_book?")}
        {/*t("next")*/}
      </button>

      <button
        onClick={handleDownload}
        disabled={isDownloading}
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
