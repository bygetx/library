const processImages = async (
  setState: (state: string) => void,
  folderPath: string,
  chosenParams: Record<string, any>,
  language: string
) => {
  try {
    console.log("chosenParams in processImages:", chosenParams);

    const response = await fetch("http://localhost:3000/process-images", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ folderPath, chosenParams, language }),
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
