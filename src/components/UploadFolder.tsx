import React, { useState } from "react";
import { handleFolderSelect } from "./uploadfolderfunctions/handleFolderSelect";
import OptionsAndImagePreview from "./uploadfolderfunctions/OptionsAndImagePreview";
import processImages from "./uploadfolderfunctions/processImages";
import { TFunction } from "i18next";
import { useTranslation } from "react-i18next";

interface UploadFolderProps {
  setState: (state: string) => void;
  setBookName: (bookName: string) => void;
  t: TFunction;
}

const UploadFolder: React.FC<UploadFolderProps> = ({
  setState,
  setBookName,
  t,
}) => {
  const [folderPath, setFolderPath] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state

  // Chosen Params object
  const [chosenParams, setChosenParams] = useState<{
    book_name: string;
    transposition: boolean;
    right_to_left: boolean;
    orient: boolean;
    padding: number;
    reverse_sort_image_files: boolean;
    mirror_image: boolean;
    flip_image: boolean;
  }>({
    book_name: folderPath
      ? folderPath.split("/").pop() || "Untitled Book"
      : "Untitled Book", // Set default name
    transposition: false,
    right_to_left: false,
    orient: false,
    padding: 12,
    reverse_sort_image_files: false,
    mirror_image: false,
    flip_image: false,
  });

  // Handle folder selection
  const handleFolderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoading(true); // Set loading state when folder is being processed
    setError(null); // Reset error

    handleFolderSelect(
      e,
      setFolderPath,
      setImageFiles,
      setSelectedImage,
      setChosenParams
    );
    setLoading(false);
  };

  const { i18n } = useTranslation();

  return (
    <div className="container p-4">
      <h1 className="text-center mb-4">{t("upload_folder")}</h1>

      {/* Folder Select */}
      <div className="mb-4">
        <label htmlFor="form-control" className="form-label">
          {t("select_book")}
        </label>
        <input
          id="form-control"
          type="file"
          webkitdirectory="true"
          directory="true"
          accept=".rar, .zip"
          onChange={handleFolderChange}
          className="form-control form-control-lg"
        />
      </div>

      {/* Display error message if any */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Display Options and Preview if folder is selected */}
      {folderPath && !loading && (
        <>
          <OptionsAndImagePreview
            selectedImage={selectedImage}
            chosenParams={chosenParams}
            setChosenParams={setChosenParams}
            t={t}
          />
          <div className="text-center mt-4">
            <button
              onClick={() => {
                setLoading(true);
                setBookName(chosenParams.book_name);
                processImages(setState, folderPath, chosenParams, i18n.language)
                  .catch(() => {
                    setError(t("error_processing_images"));
                  })
                  .finally(() => setLoading(false));
              }}
              className="btn btn-primary"
              disabled={loading} // Disable button while loading
            >
              {t("process_images")}
            </button>
          </div>
        </>
      )}

      {/* Show loading indicator when loading */}
      {loading && (
        <div className="text-center mt-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">{t("loading")}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadFolder;
