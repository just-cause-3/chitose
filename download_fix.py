import os
from icrawler.builtin import BingImageCrawler

chars = {
    'Mizushino Kazuki': 'Mizushino Kazuki "Chitose Is in the Ramune Bottle" anime portrait',
    'Iwanami Kurazunosuke': 'Iwanami Kurazunosuke "Chitose Is in the Ramune Bottle" character'
}

for folder, query in chars.items():
    path = os.path.join('Character_Images', folder)
    if not os.path.exists(path):
        os.makedirs(path)
    print(f"--- Downloading for {folder} ---")
    crawler = BingImageCrawler(storage={'root_dir': path})
    # Relaxing layout to get more results for these side characters
    crawler.crawl(keyword=query, max_num=5)
