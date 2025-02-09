type HandleFolderSelectProps = {
  event: React.ChangeEvent<HTMLInputElement>;
  setFolderPath: (path: string) => void;
  setChosenParams: React.Dispatch<
    React.SetStateAction<{
      book_name: string;
      transposition: boolean;
      right_to_left: boolean;
      orient: boolean;
      padding: number;
      reverse_sort_image_files: boolean;
      mirror_image: boolean;
      flip_image: boolean;
    }>
  >;
};

export const handleFolderSelect = async ({
  event,
  setFolderPath,
  setChosenParams,
}: HandleFolderSelectProps) => {
  const files = Array.from(event.target.files || []);
  if (files.length === 0) return;

  const backendUrl = "http://localhost:3000/upload-folder";

  const folderPath = files[0].webkitRelativePath.split("/")[0];

  setFolderPath(folderPath);
  setChosenParams((prev) => ({
    ...prev,
    book_name: folderPath,
  }));

  const formData = new FormData();
  formData.append("folderPath", folderPath);

  files.forEach((file) => {
    formData.append("files", file, file.webkitRelativePath);
  });

  try {
    const response = await fetch(backendUrl, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) throw new Error("Failed to upload folder");

    console.log("Folder uploaded successfully!");
  } catch (error) {
    console.error("Upload error:", error);
  }
};
