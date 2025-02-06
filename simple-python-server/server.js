const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { spawn } = require("child_process");
const archiver = require("archiver");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 3000;

// Enable CORS for all origins (or you can specify specific origins)
app.use(cors());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

//save a variable in app
const language_map = {};
app.set("language_map", language_map);

app.use(bodyParser.json());
const mappp1 = { false: "clockwise", true: "counterclockwise" };
const mappp2 = { false: "horizontal", true: "vertical" };

app.post("/process-images", (req, res) => {
  const { folderPath, chosenParams, language } = req.body;
  try {
    const command = [
      "python3",
      "AI/main.py",
      "--input_path",
      folderPath,
      "--output_path",
      "./output",
      "--model_path",
      "./AI/yolo11n.pt",
      "--book_name",
      chosenParams.book_name,
      "--mirror_image",
      String(chosenParams.mirror_image),
      "--transposition",
      mappp1[chosenParams.transposition],
      "--right_to_left",
      String(chosenParams.right_to_left),
      "--orient",
      mappp2[chosenParams.orient],
      "--padding",
      String(chosenParams.padding),
      "--reverse_sort_image_files",
      String(chosenParams.reverse_sort_image_files),
      "--flip_image",
      String(chosenParams.flip_image),
      "--language",
      language,
    ];

    // Spawn a new process to run the Python script
    const pythonProcess = spawn(command[0], command.slice(1));

    // Capture stdout from the Python script
    pythonProcess.stdout.on("data", (data) => {
      console.log(`stdout: ${data}`);
    });

    // Capture stderr from the Python script
    pythonProcess.stderr.on("data", (data) => {
      console.error(`stderr: ${data}`);
    });

    // Handle process close
    pythonProcess.on("close", (code) => {
      if (code === 0) {
        res.status(200).json({
          message: "Process completed successfully",
          imagesFolderPath: "./output/" + chosenParams.book_name,
          pdfBookPath: "./output/" + chosenParams.book_name + ".pdf",
        });
      } else {
        res.status(500).json({ message: "Noooooooooooo" });
      }
    });
  } catch (error) {
    console.error("Error running command process:", error);
    res.status(500).json({ message: "Error running process" });
  }
});

app.use(express.json());
app.post("/locales/:lng/:ns.missing.json", (req, res) => {
  const { lng, ns } = req.params;
  const missingKeys = req.body;

  console.log("__dirname", __dirname);
  const dir = path.join(__dirname, "public", "locales", lng);
  const filePath = path.join(dir, `${ns}.missing.json`);

  // Create folder if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Append missing keys or create the file if it doesn't exist
  let data = {};
  if (fs.existsSync(filePath)) {
    data = JSON.parse(fs.readFileSync(filePath));
  }
  const updatedData = { ...data, ...missingKeys };

  fs.writeFileSync(filePath, JSON.stringify(updatedData, null, 2));
  res.status(200).send("Missing keys saved.");
});

app.post("/download-pdf", (req, res) => {
  const { pdfBookPath, imagesFolderPath, includeCroppedImages, filename } =
    req.body;
  console.log("imagesFolderPath", imagesFolderPath);
  console.log("pdfBookPath", pdfBookPath);

  if (!pdfBookPath) {
    return res.status(400).send("No file path provided");
  }

  if (includeCroppedImages && imagesFolderPath) {
    zip_name = filename + ".zip";
    const output = fs.createWriteStream(imagesFolderPath + ".zip");
    const archive = archiver("zip", { zlib: { level: 9 } });

    output.on("close", () => {
      console.log("ZIP file has been created.");
      res.download(output.path, zip_name, (err) => {
        if (err) {
          res.status(500).send("Error downloading the file");
        }
      });
    });

    archive.on("error", (err) => {
      res.status(500).send("Error creating the archive");
    });

    archive.pipe(output);
    archive.file(pdfBookPath, { name: filename + ".pdf" });
    archive.directory(imagesFolderPath, filename);
    archive.finalize();
  } else {
    console.log("pdfBookPath link of download pdf", pdfBookPath);
    res.download(pdfBookPath, filename + ".pdf", (err) => {
      if (err) {
        res.status(500).send("Error downloading the file");
      }
    });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
