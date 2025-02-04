import { useState } from "react";
import { preview } from "./handlePreview"; // Import the preview function
import { InfoIconWithTooltip } from "icon-with-tooltip";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useTranslation } from "react-i18next";

const OptionsAndImagePreview: React.FC<{
  selectedImage: string | null;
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
    }>
  >;
}> = ({ selectedImage, chosenParams, setChosenParams }) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [imageDescription, setImageDescription] = useState<string>("");
  const handleParamChange = (param, value) => {
    setChosenParams((prevParams) => ({
      ...prevParams,
      [param]: value,
    }));
  };
  const { t } = useTranslation();

  const tooltipMessages = {
    Padding: t("Tooltip.Padding"),
    ReverseSortImageFiles: t("Tooltip.ReverseSortImageFiles"),
    RightToLeft: t("Tooltip.RightToLeft"),
    MirrorImage: t("Tooltip.MirrorImage"),
    Orientation: t("Tooltip.Orientation"),
    Transposition: t("Tooltip.Transposition"),
  };

  // Function to trigger preview
  const handlePreview = () => {
    preview(
      selectedImage,
      { ...chosenParams, imageDescription },
      setPreviewImage,
      setImageDescription
    ); // Include imageDescription
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="border p-4 rounded shadow-sm">
            <h2 className="h5 mb-3">Options</h2>

            {/* Book Name */}
            <div className="mb-3">
              <label htmlFor="bookName" className="form-label">
                Book Name
              </label>
              <input
                type="text"
                id="bookName"
                value={chosenParams.book_name}
                onChange={(e) => handleParamChange("book_name", e.target.value)}
                className="form-control"
              />
            </div>

            {/* Padding */}
            <div className="mb-3">
              <label htmlFor="padding" className="form-label">
                <span>Padding</span>
                <InfoIconWithTooltip text={tooltipMessages.Padding} />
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
                <span>Reverse Sort Image Files</span>
                <InfoIconWithTooltip
                  text={tooltipMessages.ReverseSortImageFiles}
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
                <span>Right to Left</span>
                <InfoIconWithTooltip text={tooltipMessages.RightToLeft} />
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
                <span>Mirror Image</span>
                <InfoIconWithTooltip text={tooltipMessages.MirrorImage} />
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
                <span>Orientation</span>
                <InfoIconWithTooltip text={tooltipMessages.Orientation} />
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
                  <span>Transposition</span>
                  <InfoIconWithTooltip text={tooltipMessages.Transposition} />
                </label>
              </div>
            )}

            <button className="btn btn-secondary" onClick={handlePreview}>
              Preview
            </button>
          </div>
        </div>

        <div className="col-12 mt-4">
          <div
            className="border p-4 rounded shadow-sm w-100 position-relative"
            style={{ maxHeight: "500px", maxWidth: "100%", overflow: "hidden" }}
          >
            <h2 className="h5 mb-3">Image Preview</h2>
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
              <p>No image selected</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptionsAndImagePreview;
