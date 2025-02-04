import { useTranslation } from "react-i18next";

const processImages = async (
  setState: React.Dispatch<React.SetStateAction<string>>,
  folderPath: string,
  chosenParams: Record<string, any>
) => {
  const { t } = useTranslation();

  try {
    console.log("chosenParams in processImages:", chosenParams);

    const response = await fetch("http://localhost:3000/process-images", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ folderPath, chosenParams }),
    });

    const result = await response.json();

    if (response.ok) {
      setState("Uploaded");
      console.log("Result from processImages:", result);
      localStorage.setItem("images_folder", result.imagesFolderPath);
      localStorage.setItem("pdf_file", result.pdfBookPath);
    } else {
      setState("None");
    }
  } catch (error) {
    console.error("Error running command process:", error);
    setState("None");
  }
};

export default processImages;
