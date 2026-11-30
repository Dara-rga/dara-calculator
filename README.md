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

## ការកំណត់បញ្ជីព័ត៌មានឥវ៉ាន់

មុខងារ «ព័ត៌មានឥវ៉ាន់» ប្រើ Supabase ដើម្បីឱ្យអ្នកប្រើទាំងអស់អាចមើល និងបន្ថែមកំណត់ត្រាក្នុងបញ្ជីរួមបាន។

1. បង្កើត Supabase project រួចបើក **SQL Editor**។
2. ចម្លង និងដំណើរការកូដក្នុង `supabase-setup.sql` ម្តង ដើម្បីបង្កើតតារាង និងសិទ្ធិអាន/បន្ថែម។
3. ក្នុង Supabase project ចម្លង **Project URL** និង **anon / publishable key**។
4. បញ្ចូល Project URL និង `publishableKey` នៅក្នុង `supabase-config.js` រួច deploy គេហទំព័រ។

`publishable key` អាចបង្ហាញនៅក្នុងគេហទំព័រ ដោយសារតារាងប្រើ Row Level Security។ កុំដាក់ `service_role` ឬ secret key ក្នុងគេហទំព័រ។ បញ្ជីនេះអនុញ្ញាតឱ្យសាធារណជនមើល និងបន្ថែមទិន្នន័យ ប៉ុន្តែមិនអនុញ្ញាតកែប្រែ ឬលុបកំណត់ត្រាតាមគេហទំព័រទេ។

ការស្វែងរកកូដប្រើ `product-catalog.json` ដែលផ្ទុកព័ត៌មានពី `File/Quantity On Hand Report (67).xlsx`។ កូដទាំង 49,190 ជួរនៅក្នុង Report (68) មានព័ត៌មានត្រូវគ្នា ហើយបានបញ្ចូលកូដប្លែកទាំង 49,189 ក្នុង catalog (មានកូដស្ទួនមួយជួរ)។ អាចស្វែងរក Barcode និងកូដស្តុកដែលមានអក្សរ ឬសញ្ញាផ្សេងៗបាន ដោយបញ្ចូលដៃរហូតដល់ 50 តួអក្សរ។ សម្រាប់ Barcode លេខសុទ្ធ អាចវាយ 6 ខ្ទង់ចុងក្រោយដើម្បីបង្ហាញជម្រើសផលិតផលដែលមានកូដពេញ ហើយជ្រើសរើសផលិតផលត្រឹមត្រូវ។ មុខងារ `ស្វែងរកកូតឥវ៉ាន់` បង្ហាញកូដទាំងអស់ក្នុង Catalog ជាតារាងមាន Description, Category និង Brand; អាចស្វែងរក និងបើកមើលតាមទំព័រ។ ប្រសិនបើកូដលេខ 8–14 ខ្ទង់មិនមានក្នុង catalog ប្រព័ន្ធនឹងស្វែងរកបន្ថែមតាម Open Food Facts។ ឯកសារ Excel ដើមមិនត្រូវបានបង្ហោះទៅ repository ទេ។

ការស្កេន Barcode តាមកាមេរ៉ាប្រើ [html5-qrcode](https://github.com/mebjas/html5-qrcode) (Apache-2.0) ហើយត្រូវការគេហទំព័រ HTTPS និងការអនុញ្ញាត Camera ពី browser។ បើមិនអាចប្រើកាមេរ៉ា អ្នកអាចបញ្ចូល Barcode ឬកូដដោយដៃបាន។
