# Preprocessing Plan for FER-2013

- *Face Cropping:* images are cropped to faces.
- *Resizing:* all images are 48x48 pixels
- *Grayscale:* Dataset is already grayscaled.
- *Normalization:* Pixel values will be scaled from [0, 255] to [0, 1].
- *Augmentation (Train Only):*
    - Random rotation (±10 degrees)
    - Random horizontal flip
    - Random shift and zoom (optional, small range)