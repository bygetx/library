import { useState } from "react";
import { preview } from "./handlePreview"; // Import the preview function
import { InfoIconWithTooltip } from "icon-with-tooltip";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { TFunction } from "i18next";

interface OptionsAndImagePreviewProps {
  selectedImage: string | null;
  setSelectedImage: React.Dispatch<React.SetStateAction<string | null>>;
  chosenParams: { [key: string]: any };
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
  t: TFunction;
}

const OptionsAndImagePreview: React.FC<OptionsAndImagePreviewProps> = ({
  selectedImage,
  setSelectedImage,
  chosenParams,
  setChosenParams,
  t,
}) => {
  const [fileNumber, setFileNumber] = useState<number>(1);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageDescription, setImageDescription] = useState<string>("");

  const handleParamChange = (
    param: string,
    value: string | Boolean | number
  ) => {
    setChosenParams((prevParams) => ({
      ...prevParams,
      [param]: value,
    }));
  };

  const tooltipMessages = {
    padding: t("tooltip.padding"),
    reverse_sort_image_files: t("tooltip.reverse_sort_image_files"),
    right_to_left: t("tooltip.right_to_left"),
    mirror_image: t("tooltip.mirror_image"),
    orientation: t("tooltip.orientation"),
    transposition: t("tooltip.transposition"),
    flip_image: t("tooltip.flip_image"),
  };

  const fetchImageForFileNumber = (f_number: number): Promise<string> => {
    return new Promise((resolve, reject) => {
      fetch(`http://localhost:3000/image/${f_number}`, {
        headers: { Accept: "image/*" },
      })
        .then((response) => {
          if (!response.ok) {
            return response.json().then((errorData) => {
              if (errorData.error === "Page number out of range") {
                alert(
                  t("file_number_out_of_range", {
                    min: errorData.bounds.min,
                    max: errorData.bounds.max,
                  })
                );
              }
              throw new Error(errorData.error);
            });
          }
          return response.blob();
        })
        .then((imageBlob) => {
          const imageUrl = URL.createObjectURL(imageBlob);
          resolve(imageUrl);
        })
        .catch((error) => {
          console.error("Error fetching image:", error);
          reject(error);
        });
    });
  };

  const handlePreview = async () => {
    if (fileNumber && fileNumber > 0) {
      try {
        const imageUrl = await fetchImageForFileNumber(fileNumber);
        setSelectedImage(imageUrl);
        preview(
          selectedImage, // Use the freshly retrieved image URL
          { ...chosenParams, imageDescription },
          setPreviewImage,
          setImageDescription,
          t
        );
      } catch (error) {
        console.error("Preview failed:", error);
      }
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="border p-4 rounded shadow-sm">
            <h2 className="h5 mb-3">{t("options")}</h2>

            {/* Book Name */}
            <div className="mb-3">
              <label htmlFor="bookName" className="form-label">
                {t("book_name")}
              </label>
              <input
                type="text"
                id="bookName"
                value={chosenParams.book_name}
                onChange={(e) => handleParamChange("book_name", e.target.value)}
                className="form-control"
              />
            </div>

            {/* Page Number */}
            <div className="mb-3">
              <label htmlFor="pageNumber" className="form-label">
                {t("page_number_to_preview")}
              </label>
              <input
                type="number"
                id="pageNumber"
                value={fileNumber}
                onChange={(e) => {
                  const newFileNumber = parseInt(e.target.value, 10);
                  if (!isNaN(newFileNumber) && newFileNumber > 0) {
                    setFileNumber(newFileNumber);
                  }
                }}
                className="form-control"
              />
            </div>

            {/* Padding */}
            <div className="mb-3">
              <label htmlFor="padding" className="form-label">
                <span>{t("padding")}</span>
                <InfoIconWithTooltip text={tooltipMessages.padding} />
              </label>
              <input
                type="number"
                id="padding"
                value={chosenParams.padding}
                onChange={(e) =>
                  handleParamChange("padding", parseInt(e.target.value))
                }
                className="form-control"
              />
            </div>

            {/* Reverse Sort Image Files */}
            <div className="form-check mb-3">
              <input
                type="checkbox"
                id="reverseSort"
                checked={chosenParams.reverse_sort_image_files}
                onChange={(e) =>
                  handleParamChange(
                    "reverse_sort_image_files",
                    e.target.checked
                  )
                }
                className="form-check-input"
              />
              <label htmlFor="reverseSort" className="form-checklabel">
                <span>{t("reverse_sort_image_files")}</span>
                <InfoIconWithTooltip
                  text={tooltipMessages.reverse_sort_image_files}
                />
              </label>
            </div>

            {/* Right to Left */}
            <div className="form-check mb-3">
              <input
                type="checkbox"
                id="rightToLeft"
                checked={chosenParams.right_to_left}
                onChange={(e) =>
                  handleParamChange("right_to_left", e.target.checked)
                }
                className="form-check-input"
              />
              <label htmlFor="rightToLeft" className="form-checklabel">
                <span>{t("right_to_left")}</span>
                <InfoIconWithTooltip text={tooltipMessages.right_to_left} />
              </label>
            </div>

            {/* Mirror Image */}
            <div className="form-check mb-3">
              <input
                type="checkbox"
                id="mirrorImage"
                checked={chosenParams.mirror_image}
                onChange={(e) =>
                  handleParamChange("mirror_image", e.target.checked)
                }
                className="form-check-input"
              />
              <label htmlFor="mirrorImage" className="form-checklabel">
                <span>{t("mirror_image")}</span>
                <InfoIconWithTooltip text={tooltipMessages.mirror_image} />
              </label>
            </div>

            {/* Flip Image */}
            <div className="form-check mb-3">
              <input
                type="checkbox"
                id="flipImage"
                checked={chosenParams.flip_image}
                onChange={(e) =>
                  handleParamChange("flip_image", e.target.checked)
                }
                className="form-check-input"
              />
              <label htmlFor="flipImage" className="form-check-label">
                <span>{t("flip_image")}</span>
                <InfoIconWithTooltip text={tooltipMessages.flip_image} />
              </label>
            </div>

            {/* Orientation */}
            <div className="form-check mb-3">
              <input
                type="checkbox"
                id="orientation"
                checked={chosenParams.orient}
                onChange={(e) => handleParamChange("orient", e.target.checked)}
                className="form-check-input"
              />
              <label htmlFor="orientation" className="form-checklabel">
                <span>{t("orientation")}</span>
                <InfoIconWithTooltip text={tooltipMessages.orientation} />
              </label>
            </div>

            {/* Clockwise/Counterclockwise - Conditional Rendering */}
            {chosenParams.orient && (
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  id="transposition"
                  checked={chosenParams.transposition}
                  onChange={(e) =>
                    handleParamChange("transposition", e.target.checked)
                  }
                  className="form-check-input"
                />
                <label htmlFor="transposition" className="form-checklabel">
                  <span>{t("transposition")}</span>
                  <InfoIconWithTooltip text={tooltipMessages.transposition} />
                </label>
              </div>
            )}

            <button className="btn btn-secondary" onClick={handlePreview}>
              {t("preview")}
            </button>
          </div>
        </div>

        <div className="col-12 mt-4">
          <div
            className="border p-4 rounded shadow-sm w-100 position-relative"
            style={{ maxHeight: "500px", maxWidth: "100%", overflow: "hidden" }}
          >
            <h2 className="h5 mb-3">{t("image_preview")}</h2>
            {previewImage ? (
              <div className="position-relative" style={{ height: "400px" }}>
                <TransformWrapper
                  initialScale={1}
                  minScale={0.5}
                  maxScale={3}
                  wheel={{ step: 0.1 }}
                  doubleClick={{ disabled: true }}
                >
                  <TransformComponent
                    wrapperStyle={{ width: "100%", height: "100%" }}
                  >
                    <img
                      src={previewImage}
                      alt="Preview"
                      className="img-fluid rounded"
                      style={{
                        objectFit: "contain",
                        width: "100%",
                        height: "100%",
                        cursor: "grab",
                      }}
                    />
                  </TransformComponent>
                </TransformWrapper>
                <div className="position-absolute top-0 start-50 translate-middle-x bg-light p-1 rounded shadow-sm z-2">
                  {imageDescription}
                </div>
              </div>
            ) : (
              <p>{t("no_image_selected")}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptionsAndImagePreview;
