#!sudo apt-get update
#!sudo apt-get install -y libgl1
import argparse
from microfilmic import Pipeline  # My `Pipeline` class is in `microfilmic.py`

def str2bool(value):
    if isinstance(value, bool):
        return value
    if value.lower() in ('true', '1', 'yes'):
        return True
    elif value.lower() in ('false', '0', 'no'):
        return False
    else:
        raise argparse.ArgumentTypeError('Boolean value expected.')
    
def main():
    # Parse command-line arguments
    parser = argparse.ArgumentParser(description="Run YOLO-based image processing pipeline.")

    parser.add_argument("--input_path", type=str, default="./input", help="Input directory (default: current directory).")
    parser.add_argument("--output_path", type=str, default="./output", help="Output directory (default: current directory).")
    parser.add_argument("--model_path", type=str, default="./yolo11n.pt", help="Path to the YOLO model file.")
    parser.add_argument("--plot_image", type=str2bool, default=False, help="Whether to plot results (default: False).")


    
    parser.add_argument("--book_name", type=str, required=True, help="Name of the book (folder, rar, or zip).")
    parser.add_argument("--transposition", type=str, choices=["clockwise", "counterclockwise"], default="clockwise",
                        help="Transposition for vertical orientation (default: clockwise).")
    parser.add_argument("--pdf", type=str2bool, default=True, help="Whether to generate a PDF (default: True).")
    parser.add_argument("--right_to_left", type=str2bool, default=False, help="Set to True if the first image is on the right.")

    parser.add_argument("--orient", type=str, choices=["horizontal", "vertical"], default="horizontal",
                        help="Reading orientation: horizontal or vertical (default: horizontal).")
    parser.add_argument("--padding", type=int, default=12, help="Padding for images.")
    parser.add_argument("--reverse_sort_image_files", type=str2bool, default=False, help="Reverse sort image files.")
    parser.add_argument("--mirror_image", type=str2bool, default=False, help="Mirror the image (default: False).")
    parser.add_argument("--flip_image", type=str2bool, default=False, help="Flip the image (default: False).")
    parser.add_argument("--language", type=str, default="ar", help="Language for file names (default: ar).")
    
    args = parser.parse_args()
    print("args")
    print("args")
    print(args)
    print("args")
    print("args")

    # Initialize the pipeline
    pipeline = Pipeline(args.model_path, args.input_path, args.output_path, args.language)

    # Run the pipeline
    pipeline.pipeline(
        book_name=args.book_name,
        right_to_left=args.right_to_left,
        orient=args.orient,
        transposition=args.transposition,
        pdf=args.pdf,
        plot_image=args.plot_image,
        padding= args.padding,
        reverse_sort_image_files=args.reverse_sort_image_files,
        mirror_image=args.mirror_image,
        flip_image=args.flip_image
    )

if __name__ == "__main__":
    main()

'''
And like this i can run my code in terminal:
$python main.py --book_name "book1" --transposition "counterclockwise" --orient "vertical"
'''