// src/components/EditImages.tsx
import React, { useState } from "react";
import { useTranslation } from "react-i18next";


interface EditImagesProps {
  setState: (state: string) => void;
}
const EditImages: React.FC<EditImagesProps> = ({ setState }) => {
  // This will allow to delete, rotate and rearrange images
  // images folder path is stored in localStorage.getItem("images_folder")

  // State for the checkbox
  const [includeCroppedImages, setIncludeCroppedImages] = useState(false);

  const handleDownload = async () => {
    const pdfFilePath = localStorage.getItem("pdf_file");
    const imagesFolderPath = localStorage.getItem("images_folder");

    if (!pdfFilePath) {
      alert("No file path available in localStorage");
      return;
    }
    const { t } = useTranslation();
    

    try {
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

        // Get the Content-Type from headers to determine file type
        const contentType = response.headers.get("Content-Type");
        let filename = "downloaded_file"; // Base name

        // Set appropriate extension based on Content-Type
        if (contentType === "application/pdf") {
          filename += ".pdf";
        } else if (contentType === "application/zip") {
          filename += "s.zip"; // Matches server's "downloaded_files.zip"
        }

        // Create temporary URL and download
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();

        // Cleanup
        a.remove();
        window.URL.revokeObjectURL(url);
      } else {
        console.error("Error downloading the file");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <h1>Hello World, we're in editImage</h1>

      {/* Include checkbox for "Include Cropped Images" */}
      <div>
        <input
          type="checkbox"
          id="includeCroppedImages"
          checked={includeCroppedImages}
          onChange={() => setIncludeCroppedImages(!includeCroppedImages)}
        />
        <label htmlFor="includeCroppedImages">Include Cropped Images</label>
      </div>

      <button
        onClick={() => setState("Edited")}
        className="mt-4 p-2 bg-blue-500 text-white rounded"
      >
        Next
      </button>

      <button onClick={handleDownload}>Download File</button>
    </div>
  );
};

export default EditImages;
