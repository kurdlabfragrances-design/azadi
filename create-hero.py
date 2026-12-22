from PIL import Image
import os

# Open the background image
bg = Image.open("images/food/hero-bg.jpg")

# Open the two food images (plate images)
left_plate = Image.open("images/food/plate-chicken.jpg")
right_plate = Image.open("images/food/plate-kebab.jpg")

# Resize plates to fit nicely on the banner
plate_width = 300
plate_height = int(plate_width * left_plate.height / left_plate.width)
left_plate = left_plate.resize((plate_width, plate_height), Image.Resampling.LANCZOS)
right_plate = right_plate.resize((plate_width, plate_height), Image.Resampling.LANCZOS)

# Position the plates on the background
# Left plate on the left side
left_x = 50
left_y = (bg.height - plate_height) // 2

# Right plate on the right side
right_x = bg.width - plate_width - 50
right_y = (bg.height - plate_height) // 2

# Create a new image with the background
composite = bg.copy()

# Paste the plates on the composite image
composite.paste(left_plate, (left_x, left_y), left_plate if left_plate.mode == 'RGBA' else None)
composite.paste(right_plate, (right_x, right_y), right_plate if right_plate.mode == 'RGBA' else None)

# Save the result
output_path = "images/food/hero-composite.jpg"
composite.save(output_path, quality=95)
print(f"Composite image saved to: {output_path}")
