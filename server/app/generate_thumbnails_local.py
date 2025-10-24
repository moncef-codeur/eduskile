
import json
from PIL import Image, ImageDraw, ImageFont
import os

def generate_thumbnail(formation_id, title, output_dir):
    width, height = 600, 400
    background_color = (70, 130, 180)  # SteelBlue
    text_color = (255, 255, 255)  # White

    try:
        image = Image.new("RGB", (width, height), color=background_color)
        draw = ImageDraw.Draw(image)

        # Try to load a font, fallback to default if not found
        try:
            font = ImageFont.truetype("arial.ttf", 40) # Common font on Linux
        except IOError:
            try:
                font = ImageFont.truetype("DejaVuSans-Bold.ttf", 40) # Another common font
            except IOError:
                font = ImageFont.load_default() # Fallback

        # Calculate text size and position
        text_bbox = draw.textbbox((0, 0), title, font=font)
        text_width = text_bbox[2] - text_bbox[0]
        text_height = text_bbox[3] - text_bbox[1]

        x = (width - text_width) / 2
        y = (height - text_height) / 2

        draw.text((x, y), title, font=font, fill=text_color)

        output_path = os.path.join(output_dir, f"formation_{formation_id}.png")
        image.save(output_path)
        print(f"Generated thumbnail for formation {formation_id}: {title}")
    except Exception as e:
        print(f"Error generating thumbnail for formation {formation_id} ({title}): {e}")


def main():
    json_file_path = '/home/ubuntu/formations_data.json'
    output_directory = '/home/ubuntu/eduskile/images/formations/'

    if not os.path.exists(output_directory):
        os.makedirs(output_directory)

    try:
        with open(json_file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        for formation in data:
            formation_id = formation.get('id')
            title = formation.get('title')
            if formation_id is not None and title is not None:
                generate_thumbnail(formation_id, title, output_directory)
            else:
                print(f"Skipping formation due to missing 'id' or 'title': {formation}")

    except FileNotFoundError:
        print(f"Error: {json_file_path} not found.")
    except json.JSONDecodeError:
        print(f"Error: Could not decode JSON from {json_file_path}. Check file format.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")

if __name__ == '__main__':
    main()

