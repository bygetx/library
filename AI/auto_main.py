import os
from microfilmic import Pipeline  # Import your Pipeline class

def auto_run_pipeline():
    """
    Automatically configures and runs the pipeline with pre-set parameters or user inputs.
    """

    # Set default parameters
    default_params = {
        "input_path": "./input",
        "output_path": "./output",
        "model_path": "./yolo11n.pt",
        "book_name": "book1",
        "transposition": "clockwise",  # clockwise or counterclockwise
        "pdf": True,
        "right_to_left": False,  # True if the first image is on the right
        "orient": "horizontal",  # horizontal or vertical
        "plot_image": False,  # Show bounding boxes on original images
        "padding": 12,  # Padding for the images
        "reverse_sort_image_files": False,  # Reverse the sort of image files
        "mirror_image": False,  # Whether the image is mirrored
        "flip_image": False,  # Whether the image is flipped
        "language": "ar",  # Language for file names
    }

    # Prompt user for changes to defaults (optional)
    for key in [k for k in default_params if k not in ["input_path", "output_path", "model_path", "plot_image"]]:
        value = input(f"{key} [{default_params[key]}]: ").strip()
        if value:
            # Convert True/False and integers appropriately
            if value.lower() in ["true", "false"]:
                default_params[key] = value.lower() == "true"
            elif value.isdigit():
                default_params[key] = int(value)
            else:
                default_params[key] = value

    # Initialize and run the pipeline
    pipeline = Pipeline(
        model_path=default_params["model_path"],
        input_path=default_params["input_path"],
        output_path=default_params["output_path"],
        language=default_params["language"],
    )

    pipeline.pipeline(
        book_name=default_params["book_name"],
        right_to_left=default_params["right_to_left"],
        orient=default_params["orient"],
        transposition=default_params["transposition"],
        pdf=default_params["pdf"],
        plot_image=default_params["plot_image"],
        padding=default_params["padding"],
        reverse_sort_image_files=default_params["reverse_sort_image_files"],
        mirror_image=default_params["mirror_image"],
        flip_image=default_params["flip_image"],
    )


if __name__ == "__main__":
    print("---- Running Microfilmic Pipeline ----")
    auto_run_pipeline()
    print("---- Pipeline Completed ----")
