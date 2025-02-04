const tooltipMessages = {
  Padding:
    "This will control how much space is left after the predictions of the model, higher value means no meaningful data will be left out ,however, that might lead to a lot of white space within each page (you better keep higher values if images are rotated like 10 degrees to assure or when there is writing in the margins of the page).",
  ReverseSortImageFiles:
    "Images are automatically sorted by name, this will allow you to reverse sort them by name instead.",
  RightToLeft:
    "This will indicate which page in the sequence is first, by default the first one is the leftmost page , check to change it so the first image is the rightmost one.",
  MirrorImage:
    "This will mirrorize the image , check if the image is taken trhough a mirror or from the back of the transparent paper.",
  Orientation:
    "this parameter indicates the orientation of the image, by default we assume that the image is horizental , check if the images are actually vertical.",
  Transposition:
    "this will indicate which way the vertical image is rotated , by default we assume that the images are rotated clockwise , check if the images are rotated counter clockwise.",
};

export default tooltipMessages;
