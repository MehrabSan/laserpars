import os
import csv

# مسیر دقیق ریشه پروژه - این را چک کن که درست باشد
BASE_DIR = r"D:\Laserpars_Project\ORGINAL LAST\laserpars-farsi-design"
ASSETS_DIR = os.path.join(BASE_DIR, "src", "assets", "products")
OUTPUT_FILE = os.path.join(BASE_DIR, "src", "data", "portfolioData.ts")

def generate_ts_data():
    print(f"🔍 در حال بررسی مسیر: {ASSETS_DIR}")
    
    if not os.path.exists(ASSETS_DIR):
        print(f"❌ خطا: پوشه محصولات پیدا نشد! لطفا مسیر را چک کن: {ASSETS_DIR}")
        return

    import_statements = []
    items_code = []

    folders = [f for f in os.listdir(ASSETS_DIR) if os.path.isdir(os.path.join(ASSETS_DIR, f))]
    print(f"📂 تعداد {len(folders)} پوشه پیدا شد: {folders}")

    for folder in sorted(folders):
        folder_path = os.path.join(ASSETS_DIR, folder)
        files = os.listdir(folder_path)
        
        images = sorted([f for f in files if f.endswith('.webp')])
        csv_candidates = [f for f in files if f.startswith('seo_data_') and f.endswith('.csv')]
        
        if not csv_candidates:
            print(f"⚠️ هشدار: در پوشه {folder} فایل CSV پیدا نشد.")
            continue

        print(f"📖 در حال خواندن فایل سئو برای: {folder}")
        
        try:
            with open(os.path.join(folder_path, csv_candidates[0]), mode='r', encoding='utf-8') as f:
                reader = list(csv.DictReader(f))
                if not reader:
                    print(f"❌ فایل CSV در {folder} خالی است.")
                    continue
                
                data = reader[0]
                product_title = data.get('Meta Title', 'بدون تایتل')
                product_desc = data.get('Meta Description', 'بدون توضیح')
                # استخراج Alt Text ها از هر ۳ ردیف
                alt_texts = [row.get('Alt Text', '') for row in reader]

            var_names = []
            for i, img in enumerate(images):
                var_name = f"{folder.replace('-', '')}_img{i+1}"
                import_statements.append(f"import {var_name} from '@/assets/products/{folder}/{img}';")
                var_names.append(var_name)

            item_obj = f"""  {{
    id: "{folder}",
    images: [{", ".join(var_names)}],
    title: "{product_title}",
    description: "{product_desc}",
    altTexts: {alt_texts}
  }}"""
            items_code.append(item_obj)
        except Exception as e:
            print(f"❌ خطا در پردازش پوشه {folder}: {e}")

    # ایجاد پوشه data اگر وجود ندارد
    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("\n".join(import_statements))
        f.write("\n\nexport interface PortfolioItem {\n  id: string;\n  images: any[];\n  title: string;\n  description: string;\n  altTexts: string[];\n}\n\n")
        f.write("export const portfolioItems: PortfolioItem[] = [\n")
        f.write(",\n".join(items_code))
        f.write("\n];\n")

    print(f"🚀 عملیات موفق! فایل در این مسیر ساخته شد:\n{OUTPUT_FILE}")

if __name__ == "__main__":
    generate_ts_data()