import json

with open("/home/ubuntu/formations_data.json", "r") as f:
    formations = json.load(f)

image_generation_commands = []
for formation in formations:
    thumbnail_url = formation["thumbnail_url"]
    if thumbnail_url:
        filename = thumbnail_url.split("/")[-1]
        # Correctly format the generate_image call with a list of GenerateImageImages
        image_generation_commands.append(
            f"print(default_api.generate_image(brief='Générer une image miniature pour la formation {formation['title']}.', images=[default_api.GenerateImageImages(path='/home/ubuntu/images/{filename}', prompt='Image miniature pour la formation: {formation['title']}', aspect_ratio='square')]))"
        )

with open("/home/ubuntu/eduskile/frontend/generated_image_commands.py", "w") as f:
    f.write("import default_api\n")
    f.write("import os\n")
    f.write("os.makedirs('/home/ubuntu/images', exist_ok=True)\n")
    for command in image_generation_commands:
        f.write(f"{command}\n")

print("Generated image generation commands to generated_image_commands.py")
