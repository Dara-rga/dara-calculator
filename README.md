# Sales Calculator

គេហទំព័រនេះប្រើ HTML, CSS និង JavaScript សុទ្ធ។ មិនចាំបាច់ដំឡើង server ឬ build tool ទេ។

អក្សរខ្មែរប្រើ Noto Sans Khmer ដែលដាក់ជាមួយគម្រោងក្នុងថត `fonts/` ដើម្បីរក្សារូបរាងអក្សរឱ្យដូចគ្នារវាងកុំព្យូទ័រ និងអាចប្រើបានពេល offline។ អាជ្ញាបណ្ណ font មាននៅ `fonts/OFL.txt`។

## បង្ហោះលើ GitHub Pages

1. បង្កើត GitHub repository ហើយដាក់ឯកសារគម្រោងទាំងអស់នៅឫស repository៖ `index.html`, `styles.css`, `script.js`, ថត `fonts/` និងថត `.github/workflows`។
2. Push ឯកសារទាំងនេះទៅ branch `main`។
3. នៅក្នុង repository ចូល **Settings → Pages** ហើយកំណត់ **Build and deployment → Source** ទៅជា **GitHub Actions**។
4. Workflow “Deploy website to GitHub Pages” នឹងដំណើរការ ហើយបង្ហោះគេហទំព័រដោយស្វ័យប្រវត្តិ។ រង់ចាំឱ្យវាបញ្ចប់ រួចយក URL នៅក្នុង **Settings → Pages**។

## កែប្រែ និងបច្ចុប្បន្នភាព

កែ `index.html`, `styles.css` ឬ `script.js` រួច push ការផ្លាស់ប្តូរទៅ branch `main`។ GitHub Actions នឹងបង្ហោះកំណែថ្មីដោយស្វ័យប្រវត្តិ។

## ការកំណត់ Supabase និងសិទ្ធិអ្នកប្រើ

មុខងារ «ព័ត៌មានឥវ៉ាន់» ប្រើ Supabase ដើម្បីឱ្យអ្នកប្រើទាំងអស់អាចមើល និងបន្ថែមកំណត់ត្រាក្នុងបញ្ជីរួមបាន។

1. បង្កើត Supabase project រួចបើក **SQL Editor**។
2. ចម្លង និងដំណើរការកូដក្នុង `supabase-setup.sql` ដើម្បីបង្កើតតារាង និង Row Level Security សម្រាប់បញ្ជីឥវ៉ាន់ និងលក្ខខណ្ឌប្តូរក្រុមហ៊ុន។
3. ក្នុង Supabase project ចម្លង **Project URL** និង **anon / publishable key**។
4. ក្នុង **Authentication → Users** បង្កើត ឬអញ្ជើញអ្នកប្រើ Admin ដោយប្រើអ៊ីមែល `vondara61@gmail.com`។ អាចកំណត់ពាក្យសម្ងាត់តាម Supabase Dashboard ឬប្រើតំណ invitation/recovery ដើម្បីកំណត់ពាក្យសម្ងាត់ក្នុងគេហទំព័រ (កុំដាក់ពាក្យសម្ងាត់ក្នុង source code)។
5. ក្រោយបង្កើតអ្នកប្រើរួច ដំណើរការកូដខាងក្រោមក្នុង SQL Editor ដើម្បីផ្ដល់សិទ្ធិ Admin តាម `app_metadata`៖

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where lower(email) = lower('vondara61@gmail.com');
   ```

6. នៅក្នុង **Authentication → URL Configuration** កំណត់ **Site URL** និង **Redirect URLs** ទៅ URL គេហទំព័រ រួចបញ្ចូល Project URL និង `publishableKey` នៅក្នុង `supabase-config.js` និង deploy។ អ្នកប្រើគ្រប់គ្រងចូលដោយឈ្មោះ `Dara-VS` និងពាក្យសម្ងាត់របស់គណនី Supabase។ អ្នកប្រើធម្មតាជ្រើសរើសមើលដោយមិនចាំបាច់វាយឈ្មោះ។

`publishable key` និងអ៊ីមែល Admin ត្រូវបានបង្ហាញក្នុងគេហទំព័រ។ កុំដាក់ពាក្យសម្ងាត់ ឬ `service_role`/secret key ក្នុង source code។ Supabase RLS អនុញ្ញាតឱ្យសាធារណជនមើលលក្ខខណ្ឌ ប៉ុន្តែអនុញ្ញាតឱ្យកែប្រែឯកសារលក្ខខណ្ឌតែចំពោះអ្នកដែលមាន `app_metadata.role = admin` ប៉ុណ្ណោះ។ អ្នកគ្រប់គ្រងអាចបន្ថែម កែ និងលុបជួរតារាងបាន; ការកែដំបូងនឹងរក្សាទុកទិន្នន័យដើមទៅ Supabase។ ការកំណត់ `user_metadata` មិនផ្ដល់សិទ្ធិ Admin ទេ។

មុខងារ «ព័ត៌មានឥវ៉ាន់» ជាបញ្ជីដាច់ដោយឡែក៖ សាធារណជនអាចមើល និងបន្ថែមរបាយការណ៍បាន ប៉ុន្តែមិនអាចកែប្រែ ឬលុបរបាយការណ៍ចាស់បានទេ។

ការស្វែងរកកូដប្រើ `product-catalog.json` ដែលផ្ទុកព័ត៌មានពី `File/Quantity On Hand Report (67).xlsx`។ កូដទាំង 49,190 ជួរនៅក្នុង Report (68) មានព័ត៌មានត្រូវគ្នា ហើយបានបញ្ចូលកូដប្លែកទាំង 49,189 ក្នុង catalog (មានកូដស្ទួនមួយជួរ)។ អាចស្វែងរក Barcode និងកូដស្តុកដែលមានអក្សរ ឬសញ្ញាផ្សេងៗបាន ដោយបញ្ចូលដៃរហូតដល់ 50 តួអក្សរ។ សម្រាប់ Barcode លេខសុទ្ធ អាចវាយ 6 ខ្ទង់ចុងក្រោយដើម្បីបង្ហាញជម្រើសផលិតផលដែលមានកូដពេញ ហើយជ្រើសរើសផលិតផលត្រឹមត្រូវ។ មុខងារ `ស្វែងរកកូតឥវ៉ាន់` បង្ហាញកូដទាំងអស់ក្នុង Catalog ជាតារាងមាន Description, Category និង Brand; អាចស្វែងរក និងបើកមើលតាមទំព័រ។ ប្រសិនបើកូដលេខ 8–14 ខ្ទង់មិនមានក្នុង catalog ប្រព័ន្ធនឹងស្វែងរកបន្ថែមតាម Open Food Facts។ ឯកសារ Excel ដើមមិនត្រូវបានបង្ហោះទៅ repository ទេ។

ការស្កេន Barcode តាមកាមេរ៉ាប្រើ [html5-qrcode](https://github.com/mebjas/html5-qrcode) (Apache-2.0) ហើយត្រូវការគេហទំព័រ HTTPS និងការអនុញ្ញាត Camera ពី browser។ បើមិនអាចប្រើកាមេរ៉ា អ្នកអាចបញ្ចូល Barcode ឬកូដដោយដៃបាន។
