import { TFunction } from "i18next";

async function applyMirrorImage(
  imageUrl: string,
  t: TFunction
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return reject(new Error(t("error.canvas_context_not_available")));

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.translate(img.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0);

      resolve(canvas.toDataURL());
    };
    img.onerror = () => reject(new Error(t("error.image_loading_failed")));
    img.src = imageUrl;
  });
}

async function applyFlipImage(imageUrl: string, t: TFunction): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return reject(new Error(t("error.canvas_context_not_available")));

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.save();

      ctx.translate(img.width / 2, img.height / 2);
      ctx.rotate(Math.PI);
      ctx.translate(-img.width / 2, -img.height / 2);

      ctx.drawImage(img, 0, 0);
      ctx.restore();

      resolve(canvas.toDataURL());
    };
    img.onerror = () => reject(new Error(t("error.image_loading_failed")));
    img.src = imageUrl;
  });
}

async function applyRotation(
  imageUrl: string,
  transposition: boolean,
  t: TFunction
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx)
        return reject(new Error(t("error.canvas_context_not_available")));

      canvas.width = img.height;
      canvas.height = img.width;

      ctx.save();
      if (transposition) {
        ctx.translate(img.height, 0);
        ctx.rotate(Math.PI / 2);
      } else {
        ctx.translate(0, img.width);
        ctx.rotate(-Math.PI / 2);
      }
      ctx.drawImage(img, 0, 0);
      ctx.restore();

      resolve(canvas.toDataURL());             
    };
    img.onerror = () => reject(new Error(t("error.image_loading_failed")));
    img.src = imageUrl;
  });
}

export const preview = async (
  selectedImage: string | null,
  chosenParams: { [key: string]: any },
  setPreviewImage: React.Dispatch<React.SetStateAction<string | null>>,
  setImageDescription: React.Dispatch<React.SetStateAction<string>>,
  t: TFunction
) => {
  if (!selectedImage) return;

  let transformedImage = selectedImage;

  try {
    if (chosenParams.mirror_image) {
      transformedImage = await applyMirrorImage(transformedImage, t);
    }

    if (chosenParams.flip_image) {
      transformedImage = await applyFlipImage(transformedImage, t);
    }

    if (
      chosenParams.orient &&
      typeof chosenParams.transposition === "boolean"
    ) {
      transformedImage = await applyRotation(
        transformedImage,
        chosenParams.transposition,
        t
      );
    }

    setPreviewImage(transformedImage);
    setImageDescription(
      t("description.processed_image", {
        mirror: chosenParams.mirror_image ? t("description.mirrored") : "",
        rotation: chosenParams.transposition
          ? t("description.rotated_90_ccw")
          : t("description.rotated_90_cw"),
      })
    );
  } catch (error) {
    console.error(t("error.image_processing_failed"), error);
    setImageDescription(t("error.processing_image"));
  }
};
