import React, { useState } from "react";
import { handleFolderSelect } from "./uploadfolderfunctions/handleFolderSelect";
import OptionsAndImagePreview from "./uploadfolderfunctions/OptionsAndImagePreview";
import processImages from "./uploadfolderfunctions/processImages";
import { useTranslation } from "react-i18next";

interface UploadFolderProps {
  setState: (state: string) => void;
}

const UploadFolder: React.FC<UploadFolderProps> = ({ setState }) => {
  const [folderPath, setFolderPath] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  // Chosen Params object
  const [chosenParams, setChosenParams] = useState<{
    book_name: string;
    transposition: boolean;
    right_to_left: boolean;
    orient: boolean;
    padding: number;
    reverse_sort_image_files: boolean;
    mirror_image: boolean;
  }>({
    book_name: folderPath || "",
    transposition: false,
    right_to_left: false,
    orient: false,
    padding: 12,
    reverse_sort_image_files: false,
    mirror_image: false,
  });

  const { t } = useTranslation();

  return (
    <div className="container p-4">
      <h1 className="text-center mb-4">{t("upload folder")}</h1>

      {/* Folder Select */}
      <div className="mb-4">
        <label htmlFor="form-control" className="form-label">
          {t("Select_Book")}
        </label>
        <input
          id="form-control"
          type="file"
          webkitdirectory="true"
          directory="true"
          accept=".rar, .zip"
          onChange={(e) =>
            handleFolderSelect(
              e,
              setFolderPath,
              setImageFiles,
              setSelectedImage,
              setChosenParams
            )
          }
          className="form-control form-control-lg"
        />
      </div>

      {/* Display Options and Preview if folder is selected */}
      {folderPath && (
        <>
          <OptionsAndImagePreview
            selectedImage={selectedImage}
            chosenParams={chosenParams}
            setChosenParams={setChosenParams}
          />
          <div className="text-center mt-4">
            <button
              onClick={() => processImages(setState, folderPath, chosenParams, t)}
              className="btn btn-primary"
            >
              Process Images
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default UploadFolder;
