import os

def replace_colors_in_dir(directory):
    replacements = [
        ("#0D47A4", "#00348F"),
        ("#0d47a4", "#00348F"),
        ("13, 71, 164", "0, 52, 143"),
        ("13,71,164", "0, 52, 143"),
        ("#0A2240", "#00348F"),
        ("#0a2240", "#00348F"),
        ("#05101E", "#00348F"),
        ("#05101e", "#00348F")
    ]

    for root, _, files in os.walk(directory):
        for file in files:
            if file.endswith((".css", ".jsx", ".js", ".html")):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()

                    new_content = content
                    for old, new in replacements:
                        new_content = new_content.replace(old, new)

                    if new_content != content:
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Updated {filepath}")
                except Exception as e:
                    print(f"Error processing {filepath}: {e}")

if __name__ == "__main__":
    replace_colors_in_dir("c:/Users/ASUS/OneDrive/Desktop/GyanVihar/src")
