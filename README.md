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

## Animation ស្វាគមន៍

Animation ពេលជ្រើសរើស «អ្នកប្រើធម្មតា» ប្រើ Simplified Bunny របស់ Brian Karungani ពី [LottieFiles](https://lottiefiles.com/free-animation/simplified-bunny-JYO98YZrPZ)។ វាត្រូវបានបង្ហាញដោយ Lottie SVG renderer នៅ 60 fps និងលេងឲ្យចប់ក្នុងប្រហែល 760 ms បន្ទាប់មក fade-out 240 ms។ ឯកសារ animation និងរូបភាពដែលវាត្រូវការស្ថិតនៅ `featured-entry-animation.json` និង `assets/regular-user-welcome/images/`; លក្ខខណ្ឌ Lottie Simple License ស្ថិតនៅ `assets/regular-user-welcome/LICENSE.txt`។

## Baby Artwork Studio

ពេលពង្រីក Canvas លើស 100% អាចអូសផ្ទៃទទេដោយចុចម៉ៅឆ្វេងជាប់ ដើម្បីរំកិលមើលគ្រប់ផ្នែកនៃផ្ទាំង។

ពេលជ្រើសរើសអត្ថបទ នឹងបង្ហាញ Toolbar សម្រាប់ប្ដូរពុម្ពអក្សរ ទំហំ ពណ៌ ទម្ងន់អក្សរ ទ្រេត បន្ទាត់ក្រោម ការតម្រឹម និងបែបផែន Shadow, Outline ឬ Glow។ មានជម្រើសពុម្ពអក្សរ ៥០ មុខ រួមមានពុម្ពអក្សរទូទៅ និងពុម្ពអក្សរខ្មែរដែលដំឡើងលើ Windows។ ប្រព័ន្ធប្រើ Noto Sans Khmer ជា fallback សម្រាប់អក្សរខ្មែរដែលពុម្ពអក្សរមិនគាំទ្រ។

មុខងារ **Baby Artwork Studio** ស្ថិតនៅក្នុងម៉ឺនុយ **កម្មវិធីផ្សេងៗ**។ ពេលបើក Studio ផ្ទៃកម្មវិធីជាប់ក្នុងកម្ពស់អេក្រង់ ដើម្បីមិនឲ្យទំព័រខាងក្រៅរមូរ។ វាមាន Template ដែលកែសម្រួលបាន ៤ តាម PDF របស់អ្នក រួមមានតម្លៃធម្មតា, តម្លៃបញ្ចុះ និងទិញ ២ ថែម ១ ហើយអាចចាប់ផ្ដើម Artwork ផ្ទាល់ខ្លួនពីផ្ទាំងទទេ ដោយបន្ថែមអត្ថបទ និងរូបភាព។ Toolbar បញ្ឈរបែងចែកជា Templates, Elements, Text, Uploads, Tools និង Apps; Canvas ប្រើទំហំអាចបត់បែនតាមផ្ទៃការងារ។ មានការស្វែងរក និងតម្រង, ការកែអត្ថបទ និងរូបភាពភ្លាមៗ, ការប្ដូរពណ៌/ពុម្ពអក្សរ/ទីតាំង, Preview ពេញអេក្រង់, Undo/Redo, Reset, Duplicate និង Delete។ ទំហំផ្ទាំងមាន A4 2480×3508, Square 1080×1080, Portrait 1080×1350, Story 1080×1920, Landscape 1920×1080 និង Custom ចាប់ពី 100 ដល់ 4096 px ក្នុងមួយជ្រុង។ អាចពង្រីក/បង្រួម Canvas ពី 50% ដល់ 400% ដោយចុច Ctrl ជាប់ហើយបង្វិលកង់កណ្ដាលម៉ៅ ឬប្រើប៊ូតុង ហើយមិនប្ដូរទំហំផ្ទាំងពិតទេ។ រូបភាពដែលបង្ហោះអាចជា PNG, JPEG ឬ WebP មិនលើស 10 MB ក្នុងមួយរូប។ ទិន្នន័យ Template ស្ថិតនៅក្នុង `baby-artwork-templates.js`; សមាសភាគ Canvas ស្ថិតនៅក្នុង `baby-artwork-canvas.js`; ការគ្រប់គ្រង និងកែសម្រួលស្ថិតនៅក្នុង `baby-artwork-studio.js`; ប្រព័ន្ធនាំចេញស្ថិតនៅក្នុង `baby-artwork-export.js`។ អាចនាំចេញជា PNG (រួមទាំងផ្ទៃខាងក្រោយថ្លា), JPG (គុណភាពអាចកំណត់) និង PDF មួយទំព័រ ដោយរក្សាទំហំផ្ទាំងពេញលេញ។ ការនាំចេញដំណើរការនៅក្នុង browser; PDF ដាក់ Artwork ដែលបាន Render ជារូបភាព ដើម្បីរក្សារូបរាងអក្សរខ្មែរ។ html2canvas និងអាជ្ញាបណ្ណរបស់វាស្ថិតនៅក្នុង `vendor/`។ រូបផលិតផលគំរូជារូប SVG ដើមក្នុង `assets/baby-artwork-products/`។

ឧបករណ៍ Vector ដំបូងមាន Rectangle, Ellipse និង Line ជាមួយការកំណត់ Fill/Stroke, ការតម្រឹម Element ទៅកណ្ដាល/គែម Canvas, ក្រឡាចត្រង្គ 5% និង Snap to grid។ ផ្ទាំង Layers អាចលាក់/បង្ហាញ, ចាក់សោ/ដោះសោ និងរៀបលំដាប់ Element បាន។ **Save project** ទាញយកឯកសារ `.babyartwork.json` ដែលអាចបើកកែវិញតាម **Open project**; ឯកសារនេះត្រូវបានពិនិត្យប្រភេទ Element, ពណ៌, ទំហំ និងប្រភពរូបភាពមុនបើក។ SVG នាំចេញអត្ថបទ និងរាងជា Vector, រក្សាបែបផែនអក្សរ និងប្លង់ដែលគាំទ្រ ហើយបង្កប់រូបភាពដែលបានដាក់។ Shortcuts: `Ctrl/Cmd+S` រក្សាទុក, `Ctrl/Cmd+O` បើក Project, `Ctrl/Cmd+Z` Undo, `Ctrl/Cmd+Shift+Z` ឬ `Ctrl/Cmd+Y` Redo, `Ctrl/Cmd+D` Duplicate និង `Delete` លុប Element។

## ហ្គេមខ្លាឃ្លោកខ្មែរ

បើកតាម Sidebar → **ហ្គេម** → **ខ្លាឃ្លោកខ្មែរ**។ ហ្គេមដំណើរការក្នុង iframe ដាច់ដោយឡែកពីកម្មវិធីគណនា ហើយរក្សាទុកស្ថានភាពក្នុង browser។ ឯកសារហ្គេម និងរូបក្រដាសប្រាក់ស្ថិតនៅ `games/kla-klouk-khmer/`។ Tailwind CSS, ពុម្ពអក្សរ និង Tone.js ត្រូវបានទាញយកពី CDN ដូច្នេះត្រូវការអ៊ីនធឺណិតដើម្បីផ្ទុកធនធានទាំងនោះ។ ប្រាក់ក្នុងហ្គេមជាប្រាក់និម្មិតសម្រាប់កម្សាន្តប៉ុណ្ណោះ។

## ការកំណត់ Supabase និងសិទ្ធិអ្នកប្រើ

មុខងារ «ព័ត៌មានឥវ៉ាន់» ប្រើ Supabase ដើម្បីឱ្យអ្នកប្រើទាំងអស់អាចមើល និងបន្ថែមកំណត់ត្រាក្នុងបញ្ជីរួមបាន។

1. បង្កើត Supabase project រួចបើក **SQL Editor**។
2. ចម្លង និងដំណើរការកូដក្នុង `supabase-setup.sql` ដើម្បីបង្កើតតារាង និង Row Level Security សម្រាប់បញ្ជីឥវ៉ាន់ និងលក្ខខណ្ឌប្តូរក្រុមហ៊ុន។
   ដើម្បីបើកសំណើចូលប្រើ និងការចុះឈ្មោះដោយខ្លួនឯង សូមដំណើរការ migration ទាំងនេះតាមលំដាប់៖ `supabase/migrations/20261227201000_login_requests.sql`, `supabase/migrations/20261227205000_login_requests_service_role.sql`, `supabase/migrations/20261227210000_login_requests_delete_privilege.sql` និង `supabase/migrations/20261227211000_remove_orphan_login_requests.sql`។
   ដើម្បីបង្កើតតារាងទិន្នន័យស្តុក សូមដំណើរការ migration `supabase/migrations/20261202120000_stock_inventory_alerts.sql`។ បន្ទាប់មកដំណើរការ `supabase/migrations/20261205210000_stock_inventory_withdrawals.sql`, `supabase/migrations/20261205220000_admin_stock_inventory_withdrawals_edits.sql` និង `supabase/migrations/20261205230000_stock_inventory_withdrawals_public_add_review.sql` តាមលំដាប់ ដើម្បីបើកកំណត់ត្រាដកឥវ៉ាន់ និងសិទ្ធិថ្មី។
   ដើម្បីឱ្យ Admin អាចបន្ថែម និងកែព័ត៌មានកូតក្នុង Catalog សូមដំណើរការ migration `supabase/migrations/20261205023000_admin_product_catalog_edits.sql` ផងដែរ។
   ដើម្បីបើកសិទ្ធិលុបកូត សូមដំណើរការ migration `supabase/migrations/20261205030500_admin_product_catalog_soft_delete.sql` បន្ទាប់ពី migration Catalog ខាងលើ។
   ដើម្បីឱ្យ Admin អាចកែ និងលុបកំណត់ត្រាក្នុងបញ្ជីមតិត្រឡប់ឥវ៉ាន់ សូមដំណើរការ migration `supabase/migrations/20261205033000_admin_inventory_reports_edits.sql` ផងដែរ។ ការបន្ថែមមតិត្រឡប់សាធារណៈនៅតែអាចប្រើបានដដែល។
   ដើម្បីឱ្យ Admin អាចកែ និងបន្ថែមការពិពណ៌នា ឬបញ្ជីក្នុង «របៀបយកថ្ងៃ EXP» សូមដំណើរការ migration `supabase/migrations/20261220010000_create_exp_guide_document.sql`។ អ្នកប្រើទាំងអស់អាចមើលមាតិកាដែលបានរក្សាទុក។
   Admin ក៏អាចកែសម្រួលសេចក្តីសង្ខេបលក្ខខណ្ឌប្តូរមុនថ្ងៃផុតកំណត់ផងដែរ ដោយជ្រើសរើសប្រភេទមាតិកា **សេចក្តីសង្ខេបលក្ខខណ្ឌ** ហើយកែរជួរជាទម្រង់ `ប្រភេទ|ប្តូរមុន|លក្ខខណ្ឌផ្សេងៗ` មួយជួរក្នុងមួយបន្ទាត់។
3. ក្នុង Supabase project ចម្លង **Project URL** និង **anon / publishable key**។
4. ក្នុង **Authentication → Users** បង្កើត ឬអញ្ជើញអ្នកប្រើ Admin ដោយប្រើអ៊ីមែល `vondara61@gmail.com`។ អាចកំណត់ពាក្យសម្ងាត់តាម Supabase Dashboard ឬប្រើតំណ invitation/recovery ដើម្បីកំណត់ពាក្យសម្ងាត់ក្នុងគេហទំព័រ (កុំដាក់ពាក្យសម្ងាត់ក្នុង source code)។
5. ក្រោយបង្កើតអ្នកប្រើរួច ដំណើរការកូដខាងក្រោមក្នុង SQL Editor ដើម្បីផ្ដល់សិទ្ធិ Admin តាម `app_metadata`៖

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where lower(email) = lower('vondara61@gmail.com');
   ```

6. នៅក្នុង **Authentication → URL Configuration** កំណត់ **Site URL** និង **Redirect URLs** ទៅ URL គេហទំព័រ រួចបញ្ចូល Project URL និង `publishableKey` នៅក្នុង `supabase-config.js` និង deploy។ Deploy Edge Function ដែលគ្រប់គ្រងការចូល និងសំណើអ្នកប្រើផងដែរ៖

   ```powershell
   supabase functions deploy user-management --no-verify-jwt
   ```

   អ្នកប្រើគ្រប់គ្រងចូលដោយឈ្មោះ `Dara-VS` និងពាក្យសម្ងាត់របស់គណនី Supabase។ អ្នកប្រើធម្មតាអាចបង្កើតឈ្មោះអ្នកប្រើ និងពាក្យសម្ងាត់ដោយខ្លួនឯង រួចចុច **បង្កើតគណនី និងស្នើសុំចូលប្រើ**។ គណនីអាចចូលប្រើបានក្រោយ Super Admin អនុម័តសំណើនៅក្នុង **គ្រប់គ្រងអ្នកប្រើ → សំណើចូលប្រើ**។

   ឈ្មោះអ្នកប្រើមានប្រវែងអតិបរមា ៨០ តួអក្សរ ហើយពាក្យសម្ងាត់អាចមានចាប់ពី ១ ដល់ ១២៨ តួអក្សរ។ ក្នុងផ្ទាំងគ្រប់គ្រងអ្នកប្រើ Super Admin អាចមើលពេលចូលប្រើចុងក្រោយ និងកំណត់ពាក្យសម្ងាត់ថ្មីសម្រាប់ Normal User។ ពាក្យសម្ងាត់ចាស់មិនអាចមើលបានទេ ព្រោះប្រព័ន្ធរក្សាទុកតែទម្រង់ hash ប៉ុណ្ណោះ។

`publishable key` និងអ៊ីមែល Admin ត្រូវបានបង្ហាញក្នុងគេហទំព័រ។ កុំដាក់ពាក្យសម្ងាត់ ឬ `service_role`/secret key ក្នុង source code។ Supabase RLS អនុញ្ញាតឱ្យសាធារណជនមើលលក្ខខណ្ឌ និងទិន្នន័យស្តុក ប៉ុន្តែអនុញ្ញាតឱ្យកែប្រែឯកសារទាំងនេះតែចំពោះអ្នកដែលមាន `app_metadata.role = admin` ប៉ុណ្ណោះ។ អ្នកគ្រប់គ្រងអាចបន្ថែម កែ និងលុបជួរតារាងលក្ខខណ្ឌបាន; ការកែដំបូងនឹងរក្សាទុកទិន្នន័យដើមទៅ Supabase។ ការកំណត់ `user_metadata` មិនផ្ដល់សិទ្ធិ Admin ទេ។

### តាមដានទំហំ Supabase Storage

ផ្ទាំង **Admin → Storage** បង្ហាញទំហំឯកសារដែលប្រើសរុប និងតាម Bucket រួមជាមួយ progress bar និងការព្រមាននៅពេលប្រើដល់ 80%។ ដើម្បីបើកប្រើ៖

1. ដំណើរការ migration `supabase/migrations/20261219180000_admin_storage_usage.sql` ក្នុង Supabase SQL Editor។
2. នៅ Supabase Dashboard បើក **Edge Functions → Secrets** ហើយកំណត់ `STORAGE_QUOTA_BYTES` ជាចំនួន byte នៃ Storage quota តាម plan គម្រោង។ ឧទាហរណ៍ 1 GiB គឺ `1073741824`។ កែតម្លៃនេះបើ quota ឬ plan ផ្លាស់ប្តូរ។
3. កំណត់ `STORAGE_USAGE_ALLOWED_ORIGIN` ជា origin គេហទំព័រ ដូចជា `https://dara-rga.github.io` (អាចដាក់ origin ច្រើនដោយបំបែកជាមួយ comma; កុំដាក់ path)។
4. Deploy Edge Function ពីឫស repository៖

   ```powershell
   supabase functions deploy admin-storage-usage --no-verify-jwt
   ```

Function ផ្ទៀងផ្ទាត់ session និង `app_metadata.role = 'admin'` មុនអានទំហំ។ វាប្រើ `SUPABASE_SERVICE_ROLE_KEY` តែនៅ server-side ហើយ SQL function មិនអនុញ្ញាតឱ្យ role សាធារណៈ ឬ authenticated ហៅដោយផ្ទាល់ទេ។ របាយការណ៍រាប់ទំហំឯកសារក្នុង Supabase Storage តាម metadata របស់ object; វាមិនមែនជាទំហំ Database ឬការវាស់ទំហំ plan ពី Billing API ដោយស្វ័យប្រវត្តិទេ។ ដូច្នេះ `STORAGE_QUOTA_BYTES` ត្រូវផ្គូផ្គងនឹង quota Storage របស់ project ដោយដៃ។

នៅក្នុងជម្រើសរង **ព័ត៌មានឥវ៉ាន់ → កត់ត្រាដកឥវ៉ាន់**, User ធម្មតាអាចបន្ថែមកំណត់ត្រា (ដោយមិនចាំបាច់ចូលគណនី) ប៉ុន្តែមិនអាចកែ ឬលុបបានទេ។ Admin អាចកែ និងលុបកំណត់ត្រា ហើយដាក់ស្ថានភាព **បានត្រួតពិនិត្យរួច** ឬ **មិនទាន់បានត្រួតពិនិត្យ**។ កំណត់ត្រាអាចស្វែងរកតាម Barcode/Description និងត្រងតាមប្រភេទបាន។ ការកត់ត្រានេះមិនកាត់បន្ថយចំនួនស្តុកដោយស្វ័យប្រវត្តិទេ។

មុខងារ «ព័ត៌មានឥវ៉ាន់» ជាបញ្ជីដាច់ដោយឡែក៖ សាធារណជនអាចមើល និងបន្ថែមរបាយការណ៍បាន ប៉ុន្តែមិនអាចកែប្រែ ឬលុបរបាយការណ៍ចាស់បានទេ។

ការស្វែងរកកូដប្រើ `product-catalog.json` ដែលផ្ទុកព័ត៌មានពី `File/Quantity On Hand Report (67).xlsx`។ កូដទាំង 49,190 ជួរនៅក្នុង Report (68) មានព័ត៌មានត្រូវគ្នា ហើយបានបញ្ចូលកូដប្លែកទាំង 49,189 ក្នុង catalog (មានកូដស្ទួនមួយជួរ)។ អាចស្វែងរក Barcode និងកូដស្តុកដែលមានអក្សរ ឬសញ្ញាផ្សេងៗបាន ដោយបញ្ចូលដៃរហូតដល់ 50 តួអក្សរ។ សម្រាប់ Barcode លេខសុទ្ធ អាចវាយ 6 ខ្ទង់ចុងក្រោយដើម្បីបង្ហាញជម្រើសផលិតផលដែលមានកូដពេញ ហើយជ្រើសរើសផលិតផលត្រឹមត្រូវ។ មុខងារ `ស្វែងរកកូតឥវ៉ាន់` បង្ហាញកូដទាំងអស់ក្នុង Catalog ជាតារាងមាន Description, Category និង Brand; អាចស្វែងរក និងបើកមើលតាមទំព័រ។ ប្រសិនបើកូដលេខ 8–14 ខ្ទង់មិនមានក្នុង catalog ប្រព័ន្ធនឹងស្វែងរកបន្ថែមតាម Open Food Facts។ ឯកសារ Excel ដើមមិនត្រូវបានបង្ហោះទៅ repository ទេ។
ការកែប្រែ Catalog ខាងក្រោយរចនាប័ទ្មថ្មីប្រើ `Product List Report (6).xlsx` ដែលមាន 50,226 កូតប្លែក។ `product-catalog.json` រក្សា Description, Category, Brand, Cost និង Price សម្រាប់កូតនីមួយៗ; ផ្ទាំងស្វែងរកបង្ហាញ 50 ជួរក្នុងមួយទំព័រ និងប៊ូតុងនាំចូល/នាំចេញ Excel សម្រាប់ Admin។
Admin អាចចុច **បន្ថែមកូតថ្មី**, **កែប្រែ** ឬ **លុបកូត** ក្នុងតារាង Catalog។ ការផ្លាស់ប្តូរត្រូវបានរក្សាទុកជាការផ្លាស់ប្តូររួមក្នុង Supabase ហើយបង្ហាញដល់អ្នកប្រើទាំងអស់; ការអនុញ្ញាតត្រូវបានការពារដោយ Row Level Security។ ការលុបប្រើសញ្ញាសម្គាល់ទន់ ដូច្នេះទិន្នន័យដើមមិនបាត់ ហើយការបន្ថែមកូតលេខដដែលវិញនឹងធ្វើឱ្យកូតនោះសកម្មឡើងវិញ។

ការស្កេន Barcode តាមកាមេរ៉ាប្រើ [html5-qrcode](https://github.com/mebjas/html5-qrcode) (Apache-2.0) ហើយត្រូវការគេហទំព័រ HTTPS និងការអនុញ្ញាត Camera ពី browser។ បើមិនអាចប្រើកាមេរ៉ា អ្នកអាចបញ្ចូល Barcode ឬកូដដោយដៃបាន។

## ផ្ញើមតិទៅកាន់អ្នកគ្រប់គ្រង

អ្នកណាក៏អាចផ្ញើមតិពី Sidebar បាន ដោយបញ្ចូលឈ្មោះ និងព័ត៌មានមតិ ប៉ុន្តែមិនចាំបាច់មានគណនី អ៊ីមែល ឬពាក្យសម្ងាត់ទេ។ មតិត្រូវបានរក្សាទុកក្នុងបញ្ជី Feedback Admin ហើយ Supabase Edge Function ផ្ញើការជូនដំណឹងទៅអ៊ីមែល Admin ដោយប្រើ Resend។ មុនបើកប្រើ៖

1. បង្កើតគណនី Resend និង verify domain/sender email ដែលនឹងប្រើក្នុង `FEEDBACK_FROM_EMAIL`។
2. ក្នុង Supabase Dashboard បើក **Edge Functions → Secrets** ហើយកំណត់ `RESEND_API_KEY`, `FEEDBACK_RECIPIENT_EMAIL` (Gmail ដែលទទួលមតិ), `FEEDBACK_FROM_EMAIL` (sender ដែលបាន verify នៅ Resend) និង `FEEDBACK_ALLOWED_ORIGIN` (origin គេហទំព័រ ដូចជា `https://dara-rga.github.io`; កុំដាក់ path)។
3. ដំឡើង និង login Supabase CLI រួច deploy function `send-feedback` ពីឫស repository៖

   ```powershell
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase functions deploy send-feedback
   ```

Function អនុញ្ញាតតែ origin ដែលបានកំណត់, កំណត់ទំហំ និងទម្រង់ទិន្នន័យ, មាន honeypot និងកម្រិតសំណើ។ វាប្រើ `SUPABASE_SERVICE_ROLE_KEY` នៅក្នុង Edge Function ដើម្បីរក្សាទុកមតិសាធារណៈ និងឯកសារភ្ជាប់ ដោយមិនបើកសិទ្ធិ insert ជាសាធារណៈលើ Database។ `RESEND_API_KEY` និងព័ត៌មាន secret ផ្សេងៗត្រូវរក្សាទុកក្នុង Supabase Secrets ប៉ុណ្ណោះ; កុំដាក់ក្នុង `supabase-config.js` ឬ source code។

## Feedback & Suggestion System

អ្នកប្រើសាធារណៈអាចផ្ញើមតិដោយបំពេញឈ្មោះប៉ុណ្ណោះ; មិនត្រូវការ Supabase Auth អ៊ីមែល ឬពាក្យសម្ងាត់។ មតិទាំងនេះអាចមើល និងឆ្លើយតបបានក្នុងផ្ទាំង Feedback Admin ប៉ុន្តែអ្នកផ្ញើដោយឈ្មោះប៉ុណ្ណោះមិនអាចមើលប្រវត្តិ ឬការឆ្លើយតបនៅក្នុងគណនីបានទេ។ គណនី Supabase Auth នៅតែប្រើសម្រាប់ Admin និងប្រវត្តិរបស់អ្នកប្រើដែលបានចូលគណនីពីមុន។

តារាង `feedback_submissions` ត្រូវបានបង្កើតដោយ migration `supabase/migrations/20261201213800_create_feedback_submissions.sql`។ បន្ទាប់ពីបានពិនិត្យ SQL រួច ដំណើរការ migration `supabase/migrations/20261201214100_feedback_attachments_and_user_defaults.sql` ក្នុង Supabase SQL Editor ដើម្បីកំណត់ `user_id` ដោយ `auth.uid()` និងបង្កើត private Storage bucket `feedback-attachments` ជាមួយ policies សម្រាប់រូបភាព។ អ្នកប្រើមិនអាចកំណត់ `user_id`, status ឬ Admin reply ពី browser បានទេ។ Admin permissions ប្រើ `app_metadata.role = 'admin'`.

Screenshot គាំទ្រ PNG, JPG និង WEBP រហូតដល់ 5 MB។ Bucket ជា private ហើយតំណមើលរូបភាពអាចបង្កើតបានដោយ Admin ប៉ុណ្ណោះ; កុំដាក់ `service_role` ឬ Supabase secret key ក្នុង frontend។ ការជូនដំណឹងទៅអ៊ីមែល Admin បន្តប្រើ Edge Function `send-feedback` និង Resend ដែលបានកំណត់ខាងលើ។ បើការផ្ញើអ៊ីមែលបរាជ័យ មតិនៅតែរក្សាទុក ហើយទម្រង់បង្ហាញសារព្រមាន។

ផ្ទាំង **Feedback Admin** អនុញ្ញាតឱ្យ Admin ដែលបានចូលដោយគណនី `app_metadata.role = 'admin'` មើល ស្វែងរក ត្រង និងគ្រប់គ្រងមតិ។ មុនបើកប្រើ សូមពិនិត្យ និងដំណើរការ `supabase/migrations/20261201222300_feedback_admin_dashboard.sql` ក្នុង Supabase SQL Editor។ RPC សម្រាប់ទិន្នន័យ Admin ផ្ទៀងផ្ទាត់តួនាទីនៅ database, កំណត់សិទ្ធិ update ត្រឹម status/reply និងកត់ត្រាការផ្លាស់ប្តូរទាំងនេះក្នុង audit log។

មុខងារជូនដំណឹង និងប្រវត្តិចម្លើយប្រើ migration `supabase/migrations/20261201224500_feedback_notifications_and_reply_history.sql`។ សូមពិនិត្យ SQL ហើយដំណើរការ migration នេះបន្ទាប់ពី migration Admin ខាងលើបានអនុវត្តរួច។ Trigger នៅ database កត់ត្រាចម្លើយ Admin និងបង្កើត notification ក្នុង transaction តែមួយ; RLS អនុញ្ញាតឱ្យអ្នកប្រើមើល និងសម្គាល់ថាបានអានតែ notification របស់ខ្លួន។ កម្មវិធីពិនិត្យ notification តាមចន្លោះ 60 វិនាទី ពេល tab សកម្ម និងផ្ទុកឡើងវិញពេលត្រឡប់មក tab ឬបើកបញ្ជី; មិនពឹងលើ Supabase Realtime ទេ។ ការឆ្លើយតបដែលមាន `replied_at` មុន migration ត្រូវបានបញ្ចូលទៅប្រវត្តិចម្លើយ ប៉ុន្តែមិនបង្កើត notification ចាស់ៗឡើងវិញទេ។

ដំណើរការ migration `supabase/migrations/20261202094700_public_feedback_submissions.sql` បន្ទាប់ពី migration ខាងលើ ដើម្បីអនុញ្ញាតឱ្យមានមតិសាធារណៈដែលមិនភ្ជាប់នឹង User ID និងរក្សាទុកឈ្មោះអ្នកផ្ញើ។ បន្ទាប់មក deploy Edge Function `send-feedback` ឡើងវិញ ដើម្បីឱ្យការផ្ញើមតិដោយឈ្មោះ និងរូបថតភ្ជាប់អាចប្រើបាន។
