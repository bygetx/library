import { useTranslation } from "react-i18next";

export const handleFolderSelect = (
  event: React.ChangeEvent<HTMLInputElement>,
  setFolderPath: (path: string) => void,
  setImageFiles: (files: File[]) => void,
  setSelectedImage: (image: string | null) => void,
  setChosenParams: React.Dispatch<
    React.SetStateAction<{
      book_name: string;
      transposition: boolean;
      right_to_left: boolean;
      orient: boolean;
      padding: number;
      reverse_sort_image_files: boolean;
      mirror_image: boolean;
    }>
  >
) => {
  const files = Array.from(event.target.files || []);
  const { t } = useTranslation();
  
  if (files.length > 0) {
    // Get the path relative to the folder
    const webkitRelativePath = files[0].webkitRelativePath;
    const folderPath = webkitRelativePath.split("/")[0];

    const images_folder = "./test_images";

    const absoluteFolderPath = `${images_folder}/${folderPath}`.replace(
      /\/+/g,
      "/"
    );

    setFolderPath(absoluteFolderPath);

    // Filter only png, jpg, and jpeg image files
    const imageFiles = files.filter((file) =>
      ["image/png", "image/jpg", "image/jpeg"].includes(file.type)
    );
    setImageFiles(imageFiles);
    setSelectedImage(
      imageFiles.length > 0 ? URL.createObjectURL(imageFiles[0]) : null
    );
    setChosenParams((prev) => ({
      ...prev,
      book_name: folderPath ? folderPath.split(/[\\/]/).pop() || "" : "",
    }));
  }
};
