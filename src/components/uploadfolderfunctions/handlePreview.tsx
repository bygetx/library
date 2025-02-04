// handlePreview.tsx
import { useTranslation } from "react-i18next";

async function applyMirrorImage(imageUrl: string): Promise<string> {
  const { t } = useTranslation();
  
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas context not available"));

      // Mirror/flip horizontally
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.translate(img.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0);

      resolve(canvas.toDataURL());
    };
    img.onerror = reject;
    img.src = imageUrl;
  });
}

async function applyRotation(
  imageUrl: string,
  transposition: boolean
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas context not available"));

      // Swap dimensions for rotation
      canvas.width = img.height;
      canvas.height = img.width;

      ctx.save();
      if (transposition) {
        // Rotate 90 degrees clockwise
        ctx.translate(img.height, 0);
        ctx.rotate(Math.PI / 2);
      } else {
        // Rotate 90 degrees counter-clockwise
        ctx.translate(0, img.width);
        ctx.rotate(-Math.PI / 2);
      }
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      resolve(canvas.toDataURL());
    };
    img.onerror = reject;
    img.src = imageUrl;
  });
}

// Updated preview function
export const preview = async (
  selectedImage: string | null,
  chosenParams: { [key: string]: any },
  setPreviewImage: React.Dispatch<React.SetStateAction<string | null>>,
  setImageDescription: React.Dispatch<React.SetStateAction<string>>
) => {
  if (!selectedImage) return;

  let transformedImage = selectedImage;

  try {
    if (chosenParams.mirror_image) {
      transformedImage = await applyMirrorImage(transformedImage);
    }

    if (
      chosenParams.orient &&
      typeof chosenParams.transposition === "boolean"
    ) {
      transformedImage = await applyRotation(
        transformedImage,
        chosenParams.transposition
      );
    }

    setPreviewImage(transformedImage);
    setImageDescription(
      `Processed image: ${chosenParams.mirror_image ? "mirrored, " : ""}${
        chosenParams.transposition ? "rotated 90° CCW" : "rotated 90° CW"
      }`
    );
  } catch (error) {
    console.error("Image processing failed:", error);
    setImageDescription("Error processing image");
  }
};
