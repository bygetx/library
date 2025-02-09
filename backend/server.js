const {
  INPUT_FOLDER_PATH,
  AI_MAIN_PATH,
  OUTPUT_FOLDER_PATH,
  MODEL_PATH,
} = require("./constants.js");

const multer = require("multer");
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { spawn } = require("child_process");
const archiver = require("archiver");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 3000;
let folderName = "";

// Enable CORS for all origins (or you can specify specific origins)
app.use(cors());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

const map_transposition = { false: "clockwise", true: "counterclockwise" };
const map_orientation = { false: "horizontal", true: "vertical" };
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderName = req.body.folderPath;
    if (!folderName) return cb(new Error("Missing folderPath"), "");

    const uploadPath = path.join(INPUT_FOLDER_PATH, folderName);

    if (fs.existsSync(uploadPath)) {
      fs.rmSync(uploadPath, { recursive: true });
    }

    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Buffer.from(file.originalname, "latin1").toString("utf8"));
  },
});
const upload = multer({ storage });

app.use(bodyParser.json());

app.get("/image/:fileNumber", (req, res) => {
  if (!folderName) {
    return res.status(400).json({ error: "No folder uploaded yet" });
  }

  const folderPath = path.join(INPUT_FOLDER_PATH, folderName);

  if (!fs.existsSync(folderPath)) {
    return res.status(404).json({ error: "Folder not found" });
  }

  const files = fs
    .readdirSync(folderPath, { encoding: "utf8" })
    .filter((file) => {
      return fs.statSync(path.join(folderPath, file)).isFile();
    })
    .sort();

  const fileNumber = parseInt(req.params.fileNumber, 10);

  if (isNaN(fileNumber) || fileNumber < 1) {
    return res.status(400).json({ error: "Invalid file number" });
  }

  const totalFiles = files.length;

  if (fileNumber > totalFiles) {
    return res.status(400).json({
      error: "Page number out of range",
      bounds: { min: 1, max: totalFiles },
    });
  }

  const fileName = files[fileNumber - 1];
  const filePath = path.join(folderPath, fileName);

  res.setHeader(
    "Content-Disposition",
    `inline; filename*=UTF-8''${encodeURIComponent(fileName)}`
  );
  res.sendFile(filePath, { root: "." });
});

app.post("/upload-folder", upload.array("files"), (req, res) => {
  folderName = req.body.folderPath;

  if (!folderName) {
    return res.status(400).json({ error: "Missing folderPath in request" });
  }

  res.json({ message: `Folder '${folderName}' uploaded successfully!` });
});

app.post("/process-images", (req, res) => {
  const { folderPath, chosenParams, language } = req.body;
  try {
    const command = [
      "python3",
      AI_MAIN_PATH,
      "--input_path",
      path.join(INPUT_FOLDER_PATH, folderPath),
      "--output_path",
      OUTPUT_FOLDER_PATH,
      "--model_path",
      MODEL_PATH,
      "--book_name",
      chosenParams.book_name,
      "--mirror_image",
      String(chosenParams.mirror_image),
      "--transposition",
      map_transposition[chosenParams.transposition],
      "--right_to_left",
      String(chosenParams.right_to_left),
      "--orient",
      map_orientation[chosenParams.orient],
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
    res.download(pdfBookPath, filename + ".pdf", (err) => {
      if (err) {
        console.log("err");
        console.log(err);
        res.status(500).send("Error downloading the file");
      }
    });
    console.log("pdfBookPath link of download pdf", pdfBookPath);
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
