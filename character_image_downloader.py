import os
import re
import sys
import argparse

# Check if icrawler is installed
try:
    from icrawler.builtin import BingImageCrawler
    ICRAWLER_AVAILABLE = True
except ImportError:
    ICRAWLER_AVAILABLE = False

# Hardcoded character list provided by the user
CHARACTERS = [
    "Saku Chitose",
    "Yuuko Hiiragi",
    "Yua Uchida",
    "Haru Aomi",
    "Yuzuki Nanase",
    "Asuka Nishino",
    "Kenta Yamazaki",
    "Asano Kaito",
    "Mizushino Kazuki",
    "Iwanami Kurazunosuke"
]

ANIME_NAME = "Chitose Is in the Ramune Bottle"

def sanitize_folder_name(name):
    """Sanitizes names to be used as valid Windows folder names."""
    clean = re.sub(r'[\\/*?:"<>|()]+', '_', name)
    clean = re.sub(r'_+', '_', clean).strip('_')
    return clean

def download_images(characters, anime_name, num_images=3, output_dir="Character_Images"):
    """Downloads images for each character using icrawler's Bing Crawler."""
    if not ICRAWLER_AVAILABLE:
        print("\n[ERROR] 'icrawler' library not found.")
        print("Please install it using: pip install icrawler")
        return

    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    print(f"Starting Bing Image Downloader for {len(characters)} characters...")

    for char in characters:
        folder_name = sanitize_folder_name(char)
        save_path = os.path.join(output_dir, folder_name)
        
        if not os.path.exists(save_path):
            try:
                os.makedirs(save_path)
            except Exception as e:
                print(f"Could not create directory for {char}: {e}")
                continue
        
        print(f"\n--- Downloading for: {char} ---")
        try:
            # Using BingImageCrawler with a filter for portrait (tall) images
            crawler = BingImageCrawler(storage={'root_dir': save_path})
            query = f"{char} \"{anime_name}\""
            
            # Use 'layout' filter to get portrait/tall images
            filters = dict(layout='tall')
            
            # Crawl with filters
            crawler.crawl(keyword=query, filters=filters, max_num=num_images)
            
            print(f"Finished downloading up to {num_images} images for {char}.")
        except Exception as e:
            print(f"Failed to download images for {char}: {e}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Download character images using Bing (via icrawler).")
    parser.add_argument("--count", type=int, default=3, help="Number of images per character.")
    parser.add_argument("--dry-run", action="store_true", help="List characters without downloading.")

    args = parser.parse_args()

    if args.dry_run:
        print(f"Characters detected ({len(CHARACTERS)} total):")
        for idx, name in enumerate(CHARACTERS, 1):
            print(f"{idx}. {name}")
    else:
        print(f"Starting downloader for: {', '.join(CHARACTERS)}")
        download_images(CHARACTERS, ANIME_NAME, num_images=args.count)
