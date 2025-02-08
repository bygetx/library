'''%%capture
!pip install rarfile ultralytics opencv-python matplotlib ipdb numpy torch
'''
import os
import zipfile
import rarfile
import numpy as np
import torch
import matplotlib.pyplot as plt
from PIL import Image
from ultralytics import YOLO
import matplotlib.patches as patches
import glob
import re

import tempfile
class Pipeline:
    def __init__(self, model_path, input_path, output_path, language):
        # Load the YOLO model
        Image.MAX_IMAGE_PIXELS = None
        print(os.path.abspath(os.getcwd()))  
        print("model_path" , model_path)
        model_path = os.path.join(os.getcwd() , model_path)
        self.model = YOLO(model_path)
        self.input_path = input_path
        self.output_path = output_path
        self.language = language
        self.language_map = {
            "page":
                { "ar":"صفحة",
                    "en":"page"
                    },
        }
        
    def extract_page_number(self, filename):
        word = self.language_map["page"].get(self.language, "page")
        match = re.search(rf'{word}_(\d+)', os.path.basename(filename))
        return int(match.group(1)) if match else float('inf')

    def preprocess(self, img_path, mirror_image=False):
        """
        Preprocess the image: resize, normalize, and convert to tensor.
        """
        img = Image.open(img_path)
        if mirror_image:
            img = img.transpose(Image.FLIP_LEFT_RIGHT) 
        # Save original image dimensions
        orig_width, orig_height = img.size

        # Resize the image while maintaining aspect ratio, and ensure it's divisible by 32
        if img.width > img.height:
            new_width = 640
            new_height = int(640 * img.height / img.width)
        else:
            new_height = 640
            new_width = int(640 * img.width / img.height)

        # Ensure dimensions are divisible by 32
        new_width = (new_width // 32) * 32
        new_height = (new_height // 32) * 32

        img = img.resize((new_width, new_height))

        # Convert to numpy array and ensure RGB format
        img = np.array(img)
        if len(img.shape) == 2:  # Grayscale to RGB
            img = np.expand_dims(img, axis=-1)
            img = np.repeat(img, 3, axis=-1)

        # Normalize and convert to tensor
        img = torch.from_numpy(img).float()
        img = img.permute(2, 0, 1)  # (H, W, C) -> (C, H, W)
        img /= 255.0  # Normalize to [0, 1]
        img = img.unsqueeze(0)  # Add batch dimension

        return img, (orig_width, orig_height), (new_width, new_height)

    def run_inference(self, img , original_shape , new_shape, padding):
        """
        Run inference using the provided model and image tensor.
        """
        results = self.model(img)[0]
        predictions = results.boxes  # Predicted boxes for the first image (in batch)
        bboxes = []
        orig_width , orig_height= original_shape
        new_width , new_height = new_shape
        print("predictions: ", predictions)
        for box in predictions:
            x1, y1, x2, y2 = box.xyxy[0].tolist()  # Extract box coordinates
            conf = box.conf[0].item()  # Confidence score
            cls = box.cls[0].item()   # Class info

            # Assuming orig_width, orig_height, new_width, and new_height are provided
            x1 = (x1 * orig_width / new_width) - padding
            y1 = (y1 * orig_height / new_height) - padding
            x2 = (x2 * orig_width / new_width) + padding
            y2 = (y2 * orig_height / new_height) + padding

            bboxes.append((x1, y1, x2, y2, conf, cls))

        return bboxes

    def plot_results(self, bboxes, orig_img):
        """
        Plot the original image with the provided bounding boxes.
        """
        fig, ax = plt.subplots(figsize=(70, 70))  # Adjust as needed
        ax.imshow(orig_img.convert('RGB'))
        ax.axis('off')

        # Plot the bounding boxes
        for x1, y1, x2, y2, conf, cls in bboxes:
            ax.add_patch(plt.Rectangle((x1, y1), x2 - x1, y2 - y1, linewidth=2, edgecolor='r', facecolor='none'))

        plt.show()

    def extract_book(self, book_path):
        """
        Extract the book from the provided path. Handles .rar and .zip files.
        Extracts the contents to the same directory as the book, creating a folder with the book's name.
        """
        # Get the file name (without extension) and the folder where the file is located
        book_name = os.path.splitext(os.path.basename(book_path))[0]
        extraction_dir = os.path.join(os.path.dirname(book_path), book_name)

        # Check the file extension and extract accordingly
        if book_path.endswith('.zip'):
            # Extract ZIP file
            with zipfile.ZipFile(book_path, 'r') as zip_ref:
                zip_ref.extractall(extraction_dir)
            print(f"Extracted ZIP file to {extraction_dir}")

        elif book_path.endswith('.rar'):
            # Extract RAR file
            with rarfile.RarFile(book_path, 'r') as rar_ref:
                rar_ref.extractall(extraction_dir)
            print(f"Extracted RAR file to {extraction_dir}")

        else:
            print("Unsupported file type. Only .zip and .rar files are supported.")
            return None

        return extraction_dir

    def one_im(self , image_path , padding, mirror_image, plot_image = False):
        """
        Perform preprocessing, inference, and plot results.
        """
        img, original_shape, new_shape = self.preprocess(image_path, mirror_image)
        boxes = self.run_inference(img,original_shape , new_shape, padding)
        print("boxes_insideeee: ", boxes)
        original_img = Image.open(image_path)
        if mirror_image:
            original_img = original_img.transpose(Image.FLIP_LEFT_RIGHT) 
        if plot_image:
            self.plot_results(boxes, original_img)
        return original_img, boxes

    def sort_boxes(self, bboxes, right_to_left=True, orientation="horizontal", transposition="clockwise"):
        """
        Sort bounding boxes based on orientation, right-to-left or left-to-right, and transposition.
        """
        if orientation == "horizontal":
            # Sort based on x-coordinates
            bboxes.sort(key=lambda bbox: bbox[0], reverse=right_to_left)  # Sort by x_min, reverse for right to left
        elif orientation == "vertical":
            if transposition == "clockwise":
                bboxes.sort(key=lambda bbox: bbox[1], reverse=right_to_left)
            elif transposition == "counterclockwise":
                bboxes.sort(key=lambda bbox: bbox[1], reverse= (not right_to_left))

        return bboxes


    def crop_and_save(self, original_img, bboxes,page_count , output_folder, right_to_left = True , orientation = "horizontal" , transposition = "clockwise", flip_image = False):
        """
        Crop and save images based on bounding boxes.
        """
        bboxes = self.sort_boxes(bboxes , right_to_left , orientation , transposition)
        for i, bbox in enumerate(bboxes):
            x1, y1, x2, y2, conf, cls = bbox
            cropped_img = original_img.crop((x1, y1, x2, y2))
            if flip_image:
                cropped_img = cropped_img.rotate(180, expand=True)
            if orientation == "vertical":
                if transposition == "clockwise":
                    cropped_img = cropped_img.rotate(90, expand=True)
                elif transposition == "counterclockwise":
                    cropped_img = cropped_img.rotate(-90, expand=True)

            os.makedirs(output_folder , exist_ok=True)
            output_path = os.path.join(output_folder, self.language_map['page'].get(self.language, "page") + f"_{page_count}.png")
            cropped_img.save(output_path)
            page_count += 1
        return page_count


    def pipeline(self , book_name, right_to_left = True , plot_image = False , **kwargs):
        """
        Perform preprocessing, inference, and plot results.
        """
        page_count = 1
        orientation = kwargs.get("orient" , "horizontal") #horizental , vertical
        transposition = kwargs.get("transposition" , "clockwise") # clockwise , counterclockwise
        generate_pdf = kwargs.get("pdf", False)
        padding = kwargs.get("padding" , 12)
        reverse_sort_image_files = kwargs.get("reverse_sort_image_files" , False)
        mirror_image = kwargs.get("mirror_image" , False)
        flip_image = kwargs.get("flip_image" , False)

        book_path = self.input_path

        #extract book if it is rar of zip
        if book_path.endswith(".rar") or book_path.endswith(".zip"):
            book_path = self.extract_book(book_path)
            
        if not os.path.isdir(book_path):
            print("book path is not a folder" , book_path)
            raise Exception("book path is not a folder")

        
        image_files = sorted(glob.glob(os.path.join(book_path, "*.png")) + glob.glob(os.path.join(book_path, "*.jpg")))
        print("png_files: ", image_files)
        print("image_files[:1]: " , image_files[:1])
        print("image_files" , image_files)
        print("book_path: ", book_path)
        for image_path in image_files:
            original_img, boxes = self.one_im(image_path , padding, mirror_image,plot_image)
            print('boxes: ', boxes)
            output_folder = os.path.join(self.output_path, book_name)
            page_count = self.crop_and_save(original_img , boxes, page_count ,output_folder , right_to_left , orientation , transposition, flip_image )

        if generate_pdf:
            pdf_images = []
            cropped_images = sorted(glob.glob(os.path.join(output_folder, "**", "*.png"), recursive=True),
                                key=lambda x: self.extract_page_number(x),
                                reverse=reverse_sort_image_files
                            )
            for img_path in cropped_images:
                img = Image.open(img_path).convert("RGB")
                pdf_images.append(img)

            if pdf_images:
                pdf_path = os.path.join(self.output_path, f"{book_name}.pdf")
                pdf_images[0].save(pdf_path, save_all=True, append_images=pdf_images[1:])
                print(f"PDF saved at: {pdf_path}")

                # Delete images after PDF generation
                # for img_path in cropped_images:
                #     os.remove(img_path)
                # print("All cropped images deleted after generating PDF.")
            else:
                print("No images found to generate PDF.")

'''
input_path = "." # the path whre all source folder and zip folder are stored
output_path ="."
model = "./yolo11n.pt"
book_name = "book1" # can be either a folder  , rar or zip
#params
transposition = "counterclockwise" #should be either "clockwise" or "counterclockwise"
pdf=True #whther to generate pdf or just keep seperate image files
right_to_left = False #turn to True if the first image is the one on the left
#plot_image=True # turn to True to display the bounding box on original image
orient = "vertical" #should be either "horizontal" or "vertical"
# if orient is horizental transposition var will be automatically omitted

I_I = Pipeline(model , input_path , output_path)
I_I.pipeline(book_name , right_to_left = right_to_left , orient = orient , transposition = transposition, pdf=pdf, plot_image=plot_image)'''