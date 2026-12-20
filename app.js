// ---------- Images (real, freely licensed photos; one per station with a confirmed license) ----------
const STATION_IMG = {
  'Rice & Biryani': 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=70&auto=format&fit=crop',
  'Wood-Fired Grill': 'https://cdn.pixabay.com/photo/2014/04/29/13/25/shish-kebab-334386_1280.jpg',
  'Homestyle Curries': 'https://commons.wikimedia.org/wiki/Special:FilePath/Chicken_Qaurma.jpg?width=600',
  'Sides & Breads': 'https://commons.wikimedia.org/wiki/Special:FilePath/Lachha-paratha.jpg?width=600',
  'Drinks & Desserts': 'https://commons.wikimedia.org/wiki/Special:FilePath/FOOD_Firni.jpg?width=600'
};
// Fallback drawn swatch, only used if an <img> fails to load at runtime (see dishThumb's onerror)
const STATION_SWATCH = {
  'Rice & Biryani': 'linear-gradient(135deg,#C9683B 0%,#A8431E 60%,#7a2f15 100%)',
  'Wood-Fired Grill': 'linear-gradient(135deg,#5a3a26 0%,#2e1d12 100%)',
  'Homestyle Curries': 'linear-gradient(135deg,#b05a2e 0%,#7a2f15 100%)',
  'Sides & Breads': 'linear-gradient(135deg,#E7C27A 0%,#C9A24F 60%,#9c7a32 100%)',
  'Drinks & Desserts': 'linear-gradient(135deg,#cfd9bd 0%,#8fa06f 55%,#4F5D3A 100%)'
};

// ---------- i18n ----------
const STR = {
  en: {
    kitchenStatus:"Kitchen Open · Lunch prep cutoff 2:30 PM", bagLabel:"Order Bag",
    heroNote:"A note from Chef Ibtid",
    heroH1:"Cooked slow this morning, sent to you still warm.",
    heroLede:"We cook in small batches, starting before sunrise, so nothing sits under a heat lamp waiting for an order. If a dish runs out at lunch, it's because we didn't cut corners to stretch it — we just made what the pot could hold.",
    specialLabel:"Today's special:",
    specialText:"Smoked Beef Tehari, slow-charred over coconut husk, with a side of raw mango shutki. Limited batch — goes fast after 1 PM.",
    cta:"Browse Today's Menu", heroCap:"Today's batch: Smoked Beef Tehari & Kachchi",
    catAll:"All", catRice:"Rice & Biryani", catGrill:"Wood-Fired Grill", catCurry:"Homestyle Curries", catSides:"Sides & Breads", catDrinks:"Drinks & Desserts",
    toggleAvail:"Available Now", toggleSpicy:"Spicy", toggleUnder:"Under ৳300", searchPlaceholder:"Search dishes…",
    prepSuffix:"prep", customize:"Customize", unavailable:"Unavailable", soldoutTag:"Sold out for lunch — back at 6:30 PM", pickTag:"Chef's Pick",
    modalPortionLabel:"Portion size", modalAddonLabel:"Add-ons", modalSpiceLabel:"Spice preference", modalNoteLabel:"Kitchen note",
    modalNotePlaceholder:"e.g. less oil, no coriander", addToBag:"Add to Bag",
    portionRegular:"Regular", portionFamily:"Family Pack",
    addonEgg:"Extra Egg", addonBorhani:"Borhani", addonSalad:"Salad Box",
    spiceMild:"Mild", spiceMedium:"Medium", spiceHot:"Hot",
    drawerTitle:"Your Order Bag", emptyBag:"Your bag is empty — browse the menu and add something warm.",
    promoPlaceholder:"Promo code", apply:"Apply", tipLabel:"Rider tip",
    subtotal:"Subtotal", promoLine:"Promo IBTID10", deliveryFee:"Delivery fee", riderTip:"Rider tip", total:"Total", checkout:"Proceed to Checkout",
    deliveryDetails:"Delivery details", namePlaceholder:"Full name", phonePlaceholder:"Phone number",
    addrPlaceholder:"Delivery address (house, road, area)", paymentLabel:"Payment method", cod:"Cash on Delivery", mb:"Mobile Banking",
    totalDue:"Total due", placeOrder:"Place Order", orderConfirmed:"Order confirmed",
    thankYou:(n)=>`Thank you, ${n} — your food is on its way to being cooked.`,
    totalPaid:"Total paid", estDelivery:"Estimated delivery", done:"Done", fillFields:"Please fill in your name, phone, and address.",
    footerHoursTitle:"Hours", footerHours:"Mon–Sat, 11:30 AM – 9:30 PM<br>Closed Fridays before Jummah (11 AM–2 PM)",
    footerKitchenTitle:"Kitchen", footerKitchen:"House 14, Road 7, Dhanmondi<br>Dhaka 1209, Bangladesh",
    footerContactTitle:"Contact", footerContact:"+880 1XXX-XXXXXX<br>Allergy note: dishes may contain mustard oil, nuts, dairy — ask us before ordering",
  },
  bn: {
    kitchenStatus:"রান্নাঘর খোলা · দুপুরের প্রস্তুতি শেষ হবে ২:৩০ টায়", bagLabel:"অর্ডার ব্যাগ",
    heroNote:"শেফ ইবতিদের পক্ষ থেকে একটি কথা",
    heroH1:"আজ সকালে ধীরে রান্না, এখনও গরম অবস্থায় আপনার কাছে।",
    heroLede:"আমরা অল্প পরিমাণে রান্না করি, সূর্যোদয়ের আগে শুরু করে, যাতে কোনো খাবার হিট ল্যাম্পের নিচে বসে অর্ডারের অপেক্ষায় না থাকে। দুপুরে কোনো পদ শেষ হয়ে গেলে বুঝবেন — আমরা শর্টকাট নিইনি, হাঁড়িতে যতটা ধরেছে ঠিক ততটাই রান্না করেছি।",
    specialLabel:"আজকের স্পেশাল:",
    specialText:"স্মোকড বিফ তেহারি, নারকেলের খোসার ধোঁয়ায় ধীরে পোড়ানো, সাথে কাঁচা আমের শুটকি। সীমিত পরিমাণ — দুপুর ১টার পর দ্রুত শেষ হয়ে যায়।",
    cta:"আজকের মেনু দেখুন", heroCap:"আজকের ব্যাচ: স্মোকড বিফ তেহারি ও কাচ্চি",
    catAll:"সব", catRice:"ভাত ও বিরিয়ানি", catGrill:"কাঠ-কয়লার গ্রিল", catCurry:"ঘরোয়া তরকারি", catSides:"সাইড ও রুটি", catDrinks:"পানীয় ও মিষ্টি",
    toggleAvail:"এখন পাওয়া যাচ্ছে", toggleSpicy:"ঝাল", toggleUnder:"৳৩০০ এর নিচে", searchPlaceholder:"খাবার খুঁজুন…",
    prepSuffix:"প্রস্তুতি", customize:"কাস্টমাইজ করুন", unavailable:"অনুপলব্ধ", soldoutTag:"দুপুরের জন্য শেষ — সন্ধ্যা ৬:৩০ এ আবার পাবেন", pickTag:"শেফের পছন্দ",
    modalPortionLabel:"পরিমাণ", modalAddonLabel:"অ্যাড-অন", modalSpiceLabel:"ঝালের পছন্দ", modalNoteLabel:"রান্নাঘরে নোট",
    modalNotePlaceholder:"যেমন: কম তেল, ধনেপাতা ছাড়া", addToBag:"ব্যাগে যোগ করুন",
    portionRegular:"নিয়মিত", portionFamily:"ফ্যামিলি প্যাক",
    addonEgg:"অতিরিক্ত ডিম", addonBorhani:"বোরহানি", addonSalad:"সালাদ বক্স",
    spiceMild:"হালকা", spiceMedium:"মাঝারি", spiceHot:"ঝাল",
    drawerTitle:"আপনার অর্ডার ব্যাগ", emptyBag:"আপনার ব্যাগ খালি — মেনু দেখুন আর গরম কিছু যোগ করুন।",
    promoPlaceholder:"প্রোমো কোড", apply:"প্রয়োগ করুন", tipLabel:"রাইডার টিপ",
    subtotal:"সাবটোটাল", promoLine:"প্রোমো IBTID10", deliveryFee:"ডেলিভারি ফি", riderTip:"রাইডার টিপ", total:"মোট", checkout:"চেকআউট করুন",
    deliveryDetails:"ডেলিভারির বিবরণ", namePlaceholder:"পুরো নাম", phonePlaceholder:"ফোন নম্বর",
    addrPlaceholder:"ডেলিভারি ঠিকানা (বাসা, রোড, এলাকা)", paymentLabel:"পেমেন্ট পদ্ধতি", cod:"ক্যাশ অন ডেলিভারি", mb:"মোবাইল ব্যাংকিং",
    totalDue:"মোট পরিশোধ্য", placeOrder:"অর্ডার করুন", orderConfirmed:"অর্ডার নিশ্চিত হয়েছে",
    thankYou:(n)=>`ধন্যবাদ, ${n} — আপনার খাবার রান্না হচ্ছে।`,
    totalPaid:"মোট পরিশোধিত", estDelivery:"আনুমানিক ডেলিভারি সময়", done:"সম্পন্ন", fillFields:"দয়া করে আপনার নাম, ফোন এবং ঠিকানা পূরণ করুন।",
    footerHoursTitle:"সময়সূচি", footerHours:"সোম–শনি, সকাল ১১:৩০ – রাত ৯:৩০<br>জুমার আগে শুক্রবার বন্ধ (সকাল ১১টা–দুপুর ২টা)",
    footerKitchenTitle:"রান্নাঘর", footerKitchen:"বাড়ি ১৪, রোড ৭, ধানমন্ডি<br>ঢাকা ১২০৯, বাংলাদেশ",
    footerContactTitle:"যোগাযোগ", footerContact:"+৮৮০ ১XXX-XXXXXX<br>অ্যালার্জি নোট: খাবারে সরিষার তেল, বাদাম, দুধ থাকতে পারে — অর্ডারের আগে আমাদের জিজ্ঞেস করুন",
  }
};
let LANG = localStorage.getItem('ihs_lang') || 'en';
function t(key){ const v = STR[LANG][key]; return v===undefined ? STR.en[key] : v; }

// ---------- Dish Data (bn fields alongside en) ----------
const DISHES = [
  {id:'d1',name:'Smoked Beef Tehari',nameBn:'স্মোকড বিফ তেহারি',station:'Rice & Biryani',price:320,portion:'Serves 1 generously',portionBn:'১ জনের জন্য পেট ভরে',spice:3,prep:'25–30 min',prepBn:'২৫-৩০ মিনিট',pick:true,soldout:false,desc:'Charred beef chunks folded into mustard-oil rice, slow smoked over coconut husk.',descBn:'নারকেলের খোসার ধোঁয়ায় রান্না করা গরুর মাংসের টুকরো, সরিষার তেলের ভাতে মাখানো।'},
  {id:'d2',name:'Chicken Kachchi',nameBn:'চিকেন কাচ্চি',station:'Rice & Biryani',price:290,portion:'Serves 1 generously',portionBn:'১ জনের জন্য পেট ভরে',spice:1,prep:'30 min',prepBn:'৩০ মিনিট',pick:false,soldout:false,desc:'Layered basmati and marinated chicken, sealed and dum-cooked till the rice drinks up the gravy.',descBn:'ম্যারিনেট করা মুরগির সাথে স্তরে সাজানো বাসমতি চাল, দমে রান্না যতক্ষণ না চাল ঝোল টেনে নেয়।'},
  {id:'d3',name:'Mutton Morog Polao',nameBn:'মাটন মোরগ পোলাও',station:'Rice & Biryani',price:360,portion:'Serves 1–2',portionBn:'১-২ জনের জন্য',spice:1,prep:'35 min',prepBn:'৩৫ মিনিট',pick:false,soldout:true,desc:'Ghee rice with slow-braised mutton, raisins, and fried onion.',descBn:'ঘি দেওয়া পোলাওয়ের সাথে ধীরে রান্না করা মাটন, কিশমিশ আর ভাজা পেঁয়াজ।'},
  {id:'d4',name:'Egg Fried Rice',nameBn:'ডিম ফ্রায়েড রাইস',station:'Rice & Biryani',price:180,portion:'Serves 1',portionBn:'১ জনের জন্য',spice:1,prep:'15 min',prepBn:'১৫ মিনিট',pick:false,soldout:false,desc:'Wok-tossed rice with egg ribbons, spring onion, and a dash of soy.',descBn:'ডিমের ফিতা, স্প্রিং অনিয়ন আর সামান্য সয়া সসে ওঅক-টস করা ভাত।'},
  {id:'d5',name:'Sutta Kabab Platter',nameBn:'সুত্তা কাবাব প্লাটার',station:'Wood-Fired Grill',price:340,portion:'6 skewers',portionBn:'৬টি শিক',spice:2,prep:'20 min',prepBn:'২০ মিনিট',pick:true,soldout:false,desc:'Beef cubes marinated overnight in papaya and ghee, finished over open coal.',descBn:'পেঁপে আর ঘিয়ে সারারাত ম্যারিনেট করা গরুর মাংস, খোলা কয়লার আঁচে সেঁকা।'},
  {id:'d6',name:'Tandoori Chicken Half',nameBn:'তন্দুরি চিকেন হাফ',station:'Wood-Fired Grill',price:280,portion:'Half chicken',portionBn:'আধা মুরগি',spice:2,prep:'25 min',prepBn:'২৫ মিনিট',pick:false,soldout:false,desc:'Yogurt-marinated chicken, charred dark at the edges, served with mint chutney.',descBn:'দই-ম্যারিনেট করা মুরগি, কিনারায় গাঢ় পোড়া, পুদিনার চাটনির সাথে পরিবেশিত।'},
  {id:'d7',name:'Bihari Boti Kabab',nameBn:'বিহারি বোটি কাবাব',station:'Wood-Fired Grill',price:250,portion:'Serves 1',portionBn:'১ জনের জন্য',spice:3,prep:'20 min',prepBn:'২০ মিনিট',pick:false,soldout:false,desc:'Slow-grilled beef cubes in a dry Bihari-style marinade, smoky and sharp.',descBn:'শুকনো বিহারি স্টাইলের মসলায় ধীরে গ্রিল করা গরুর মাংসের কিউব, ধোঁয়াটে ও ঝাঁঝালো।'},
  {id:'d8',name:'Grilled Hilsha Fillet',nameBn:'গ্রিলড ইলিশ ফিলে',station:'Wood-Fired Grill',price:420,portion:'1 fillet',portionBn:'১ ফিলে',spice:1,prep:'20 min',prepBn:'২০ মিনিট',pick:false,soldout:true,desc:'River hilsha marinated in mustard paste, grilled whole over low coal.',descBn:'সরিষা বাটায় ম্যারিনেট করা নদীর ইলিশ, কম আঁচের কয়লায় আস্ত গ্রিল করা।'},
  {id:'d9',name:'Beef Bhuna',nameBn:'বিফ ভুনা',station:'Homestyle Curries',price:300,portion:'Serves 1',portionBn:'১ জনের জন্য',spice:3,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Thick, dark beef curry reduced slowly in its own fat — no shortcuts, no added water.',descBn:'নিজের তেলেই ধীরে কষানো গাঢ়, কালচে গরুর মাংসের তরকারি — কোনো শর্টকাট নেই, বাড়তি পানি নেই।'},
  {id:'d10',name:'Chicken Rezala',nameBn:'চিকেন রেজালা',station:'Homestyle Curries',price:260,portion:'Serves 1',portionBn:'১ জনের জন্য',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Mild yogurt-and-cashew chicken curry, gently spiced, a little sweet.',descBn:'দই আর কাজু দিয়ে হালকা মসলার মুরগির তরকারি, সামান্য মিষ্টি স্বাদের।'},
  {id:'d11',name:'Shorshe Ilish',nameBn:'শর্ষে ইলিশ',station:'Homestyle Curries',price:380,portion:'2 pieces',portionBn:'২ পিস',spice:2,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:true,soldout:false,desc:'Hilsha simmered in a sharp mustard-seed gravy — a true home kitchen classic.',descBn:'ঝাঁঝালো সরিষা বাটার ঝোলে সেদ্ধ ইলিশ — আসল ঘরোয়া রান্নার স্বাদ।'},
  {id:'d12',name:'Dal Bhuna',nameBn:'ডাল ভুনা',station:'Homestyle Curries',price:120,portion:'Serves 1',portionBn:'১ জনের জন্য',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Red lentils tempered twice, finished with fried garlic and whole chili.',descBn:'দুইবার ফোড়ন দেওয়া মসুর ডাল, ভাজা রসুন আর আস্ত মরিচ দিয়ে শেষ করা।'},
  {id:'d13',name:'Porota (2 pcs) + Alur Dom',nameBn:'পরোটা (২ পিস) + আলুর দম',station:'Sides & Breads',price:110,portion:'2 parathas',portionBn:'২টি পরোটা',spice:1,prep:'10 min',prepBn:'১০ মিনিট',pick:false,soldout:false,desc:'Flaky layered flatbread with a spiced potato curry on the side.',descBn:'কুড়মুড়ে স্তরে স্তরে পরোটার সাথে মসলাদার আলুর দম।'},
  {id:'d14',name:'Naan Basket',nameBn:'নান বাস্কেট',station:'Sides & Breads',price:150,portion:'3 pieces',portionBn:'৩ পিস',spice:1,prep:'12 min',prepBn:'১২ মিনিট',pick:false,soldout:false,desc:'Tandoor-baked naan, brushed with ghee, served fresh out of the clay oven.',descBn:'তন্দুরে বেক করা নান, ঘি মাখানো, গরম তন্দুর থেকে সরাসরি।'},
  {id:'d15',name:'Salad Box',nameBn:'সালাদ বক্স',station:'Sides & Breads',price:60,portion:'1 box',portionBn:'১ বক্স',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Cucumber, tomato, onion, and green chili with a squeeze of lime.',descBn:'শসা, টমেটো, পেঁয়াজ আর কাঁচা মরিচ, সাথে একটু লেবুর রস।'},
  {id:'d16',name:'Borhani (Chilled)',nameBn:'বোরহানি (ঠান্ডা)',station:'Drinks & Desserts',price:50,portion:'400ml',portionBn:'৪০০ মিলি',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Spiced yogurt drink — mint, mustard, and black salt, served cold.',descBn:'মসলাদার দইয়ের শরবত — পুদিনা, সরিষা আর কালো লবণ দিয়ে ঠান্ডা পরিবেশিত।'},
  {id:'d17',name:'Firni',nameBn:'ফিরনি',station:'Drinks & Desserts',price:90,portion:'1 clay bowl',portionBn:'১ মাটির বাটি',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Rice pudding set in a clay bowl, lightly perfumed with cardamom.',descBn:'মাটির বাটিতে জমানো পায়েস, এলাচের হালকা সুবাস দেওয়া।'},
  {id:'d18',name:'Lebu Pani',nameBn:'লেবু পানি',station:'Drinks & Desserts',price:40,portion:'1 glass',portionBn:'১ গ্লাস',spice:1,prep:'ready now',prepBn:'এখনই প্রস্তুত',pick:false,soldout:false,desc:'Fresh lemon water with black salt and a hint of roasted cumin.',descBn:'কালো লবণ আর সামান্য ভাজা জিরা দেওয়া তাজা লেবুর শরবত।'},
];
const ADDON_PRICE = {'Extra Egg':30,'Borhani':50,'Salad Box':60};
const ADDON_KEY = {'Extra Egg':'addonEgg','Borhani':'addonBorhani','Salad Box':'addonSalad'};
const PORTION_PRICE = {'Regular':0,'Family Pack':220};
const PORTION_KEY = {'Regular':'portionRegular','Family Pack':'portionFamily'};
const SPICE_KEY = {'Mild':'spiceMild','Medium':'spiceMedium','Hot':'spiceHot'};

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem('ihs_cart')||'[]');
let promo = localStorage.getItem('ihs_promo')||'';
let tip = parseInt(localStorage.getItem('ihs_tip')||'0',10);
let activeCat = 'All', filterAvail=false, filterSpicy=false, filterUnder300=false, searchTerm='';
let modalDish=null, modalState={portion:'Regular',addons:[],spice:'Medium',note:''};

function saveCart(){ localStorage.setItem('ihs_cart',JSON.stringify(cart)); localStorage.setItem('ihs_promo',promo); localStorage.setItem('ihs_tip',tip); updateBagCount(); }
function updateBagCount(){ const n = cart.reduce((s,i)=>s+i.qty,0); document.getElementById('bagCount').textContent = n; }

// ---------- Translate static page chrome ----------
function translateStatic(){
  document.getElementById('htmlRoot').lang = LANG;
  const map = {
    kitchenStatus:'kitchenStatus', bagLabelText:'bagLabel', heroNote:'heroNote', heroH1:'heroH1', heroLede:'heroLede',
    specialLabel:'specialLabel', specialText:'specialText', ctaBrowse:'cta', heroCap:'heroCap',
    chipAll:'catAll', chipRice:'catRice', chipGrill:'catGrill', chipCurry:'catCurry', chipSides:'catSides', chipDrinks:'catDrinks',
    toggleAvail:'toggleAvail', toggleSpicy:'toggleSpicy', toggleUnder300:'toggleUnder',
    modalPortionLabel:'modalPortionLabel', modalAddonLabel:'modalAddonLabel', modalSpiceLabel:'modalSpiceLabel', modalNoteLabel:'modalNoteLabel',
    drawerTitle:'drawerTitle',
    footerHoursTitle:'footerHoursTitle', footerKitchenTitle:'footerKitchenTitle', footerContactTitle:'footerContactTitle',
  };
  Object.keys(map).forEach(elId=>{ const el=document.getElementById(elId); if(el) el.textContent = t(map[elId]); });
  document.getElementById('footerHoursText').innerHTML = t('footerHours');
  document.getElementById('footerKitchenText').innerHTML = t('footerKitchen');
  document.getElementById('footerContactText').innerHTML = t('footerContact');
  document.getElementById('searchInput').placeholder = t('searchPlaceholder');
  document.getElementById('mNote').placeholder = t('modalNotePlaceholder');
  document.getElementById('langToggle').textContent = LANG==='en' ? 'বাং / EN' : 'EN / বাং';
}

// ---------- Render Dish Grid ----------
function spiceDots(level){
  let h='<span class="spice-dots">';
  for(let i=1;i<=3;i++) h += `<span class="${i<=level?'on':''}"></span>`;
  return h+'</span>';
}
function dishThumb(d){
  const swatch = STATION_SWATCH[d.station] || 'linear-gradient(135deg,#C9683B 0%,#7a2f15 100%)';
  const img = STATION_IMG[d.station];
  if(img) return `<img class="dish-thumb" loading="lazy" src="${img}" alt="${LANG==='bn'?d.nameBn:d.name}" onerror="this.outerHTML='&lt;div class=&quot;dish-swatch&quot; style=&quot;background:${swatch}&quot;&gt;&lt;/div&gt;'">`;
  return `<div class="dish-swatch" style="background:${swatch}"></div>`;
}
function renderGrid(){
  const grid = document.getElementById('dishGrid');
  grid.innerHTML='';
  DISHES.forEach(d=>{
    const matchesCat = activeCat==='All' || d.station===activeCat;
    const matchesAvail = !filterAvail || !d.soldout;
    const matchesSpicy = !filterSpicy || d.spice>=2;
    const matchesPrice = !filterUnder300 || d.price<300;
    const matchesSearch = !searchTerm || d.name.toLowerCase().includes(searchTerm) || d.desc.toLowerCase().includes(searchTerm) || (d.nameBn && d.nameBn.includes(searchTerm));
    const visible = matchesCat && matchesAvail && matchesSpicy && matchesPrice && matchesSearch;
    const name = LANG==='bn' ? d.nameBn : d.name;
    const desc = LANG==='bn' ? d.descBn : d.desc;
    const portion = LANG==='bn' ? d.portionBn : d.portion;
    const prep = LANG==='bn' ? d.prepBn : d.prep;
    const stationLabel = LANG==='bn' ? t({'Rice & Biryani':'catRice','Wood-Fired Grill':'catGrill','Homestyle Curries':'catCurry','Sides & Breads':'catSides','Drinks & Desserts':'catDrinks'}[d.station]) : d.station;
    const card = document.createElement('div');
    card.className='dish';
    if(!visible) card.hidden = true;
    card.innerHTML = `
      ${dishThumb(d)}
      <div class="tagrow">
        ${d.pick?`<span class="tag pick">${t('pickTag')}</span>`:''}
        ${d.soldout?`<span class="tag soldout">${t('soldoutTag')}</span>`:''}
      </div>
      <span class="station">${stationLabel}</span>
      <h3>${name}</h3>
      <p class="desc">${desc} <em>${portion}</em></p>
      <div class="meta-row"><span>${prep} ${t('prepSuffix')}</span>${spiceDots(d.spice)}</div>
      <div class="price-row">
        <span class="price tabular">৳${d.price}</span>
        <button class="add-btn" data-id="${d.id}" ${d.soldout?'disabled':''}>${d.soldout?t('unavailable'):t('customize')}</button>
      </div>`;
    grid.appendChild(card);
  });
  grid.querySelectorAll('.add-btn:not(:disabled)').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.id)));
}

// ---------- Filter Bar ----------
document.getElementById('filterWrap').addEventListener('click', e=>{
  if(e.target.matches('.chip')){
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
    e.target.classList.add('active'); activeCat = e.target.dataset.cat; renderGrid();
  }
});
document.getElementById('toggleAvail').addEventListener('click', e=>{ filterAvail=!filterAvail; e.target.classList.toggle('active'); renderGrid(); });
document.getElementById('toggleSpicy').addEventListener('click', e=>{ filterSpicy=!filterSpicy; e.target.classList.toggle('active'); renderGrid(); });
document.getElementById('toggleUnder300').addEventListener('click', e=>{ filterUnder300=!filterUnder300; e.target.classList.toggle('active'); renderGrid(); });
document.getElementById('searchInput').addEventListener('input', e=>{ searchTerm = e.target.value.toLowerCase(); renderGrid(); });
document.getElementById('ctaBrowse').addEventListener('click', ()=>document.getElementById('menu').scrollIntoView({behavior:'smooth'}));
document.getElementById('langToggle').addEventListener('click', ()=>{
  LANG = LANG==='en' ? 'bn' : 'en';
  localStorage.setItem('ihs_lang', LANG);
  translateStatic(); renderGrid();
  if(document.getElementById('drawer').classList.contains('open')) renderDrawer();
});

// ---------- Modal ----------
function openModal(id){
  modalDish = DISHES.find(d=>d.id===id);
  modalState = {portion:'Regular',addons:[],spice:'Medium',note:''};
  document.getElementById('mStation').textContent = LANG==='bn' ? t({'Rice & Biryani':'catRice','Wood-Fired Grill':'catGrill','Homestyle Curries':'catCurry','Sides & Breads':'catSides','Drinks & Desserts':'catDrinks'}[modalDish.station]) : modalDish.station;
  document.getElementById('mName').textContent = LANG==='bn' ? modalDish.nameBn : modalDish.name;
  document.getElementById('mDesc').textContent = (LANG==='bn' ? modalDish.descBn : modalDish.desc) + ' — ' + (LANG==='bn' ? modalDish.portionBn : modalDish.portion);
  renderOptRow('mPortion', Object.keys(PORTION_PRICE), modalState.portion, (val)=>{modalState.portion=val; renderModalPrice();}, true, PORTION_PRICE, PORTION_KEY);
  renderAddonRow();
  renderOptRow('mSpice', ['Mild','Medium','Hot'], modalState.spice, (val)=>{modalState.spice=val;}, true, null, SPICE_KEY);
  document.getElementById('mNote').value='';
  document.getElementById('mAddToBag').textContent = t('addToBag');
  renderModalPrice();
  document.getElementById('dishOverlay').classList.add('open');
}
function renderOptRow(elId, options, current, onSel, single, priceMap, keyMap){
  const el = document.getElementById(elId); el.innerHTML='';
  options.forEach(opt=>{
    const btn = document.createElement('button');
    btn.className='opt'+(current===opt?' sel':'');
    const label = keyMap ? t(keyMap[opt]) : opt;
    btn.textContent = priceMap && priceMap[opt] ? `${label} (+৳${priceMap[opt]})` : label;
    btn.addEventListener('click',()=>{
      if(single){ el.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel')); btn.classList.add('sel'); }
      onSel(opt);
    });
    el.appendChild(btn);
  });
}
function renderAddonRow(){
  const el = document.getElementById('mAddons'); el.innerHTML='';
  Object.keys(ADDON_PRICE).forEach(opt=>{
    const btn = document.createElement('button');
    btn.className='opt';
    btn.textContent = `${t(ADDON_KEY[opt])} (+৳${ADDON_PRICE[opt]})`;
    btn.addEventListener('click',()=>{
      if(modalState.addons.includes(opt)){ modalState.addons = modalState.addons.filter(a=>a!==opt); btn.classList.remove('sel'); }
      else { modalState.addons.push(opt); btn.classList.add('sel'); }
      renderModalPrice();
    });
    el.appendChild(btn);
  });
}
function modalTotal(){
  let tot = modalDish.price + (PORTION_PRICE[modalState.portion]||0);
  modalState.addons.forEach(a=>tot+=ADDON_PRICE[a]);
  return tot;
}
function renderModalPrice(){ document.getElementById('mPrice').textContent = `৳${modalTotal()}`; }
document.getElementById('closeModal').addEventListener('click', ()=>document.getElementById('dishOverlay').classList.remove('open'));
document.getElementById('dishOverlay').addEventListener('click', e=>{ if(e.target.id==='dishOverlay') e.currentTarget.classList.remove('open'); });
document.getElementById('mAddToBag').addEventListener('click', ()=>{
  modalState.note = document.getElementById('mNote').value.trim();
  const unitPrice = modalTotal();
  cart.push({
    key: Date.now()+Math.random(),
    name: modalDish.name, nameBn: modalDish.nameBn, station: modalDish.station,
    portion: modalState.portion, addons:[...modalState.addons], spice: modalState.spice, note: modalState.note,
    unitPrice, qty:1
  });
  saveCart();
  document.getElementById('dishOverlay').classList.remove('open');
  openDrawer();
});

// ---------- Cart Drawer ----------
function zoneFee(){ return parseInt(document.getElementById('zoneSelect').value,10); }
function subtotal(){ return cart.reduce((s,i)=>s+i.unitPrice*i.qty,0); }
function discount(){ return promo==='IBTID10' ? Math.round(subtotal()*0.1) : 0; }
function total(){ return subtotal() - discount() + zoneFee() + tip; }

function renderDrawer(){
  const body = document.getElementById('drawerBody');
  if(cart.length===0){ body.innerHTML = `<p style="color:var(--ink-soft);font-size:14px;">${t('emptyBag')}</p>`; }
  else {
    body.innerHTML = cart.map((item,idx)=>{
      const nm = LANG==='bn' && item.nameBn ? item.nameBn : item.name;
      const portionLabel = t(PORTION_KEY[item.portion]);
      const spiceLabel = t(SPICE_KEY[item.spice]);
      const addonLabels = item.addons.map(a=>t(ADDON_KEY[a])).join(', ');
      return `
      <div class="cart-item">
        <div class="info">
          <b>${nm}</b><br>
          <span class="opts">${portionLabel}${item.addons.length?' · '+addonLabels:''} · ${spiceLabel}${item.note?' · "'+item.note+'"':''}</span><br>
          <span class="tabular">৳${item.unitPrice} ${LANG==='bn'?'প্রতিটি':'each'}</span>
        </div>
        <div class="qty-ctrl">
          <button data-act="dec" data-idx="${idx}">–</button>
          <span class="tabular">${item.qty}</span>
          <button data-act="inc" data-idx="${idx}">+</button>
        </div>
      </div>`;
    }).join('');
    body.querySelectorAll('button[data-act]').forEach(b=>b.addEventListener('click',()=>{
      const idx = +b.dataset.idx;
      if(b.dataset.act==='inc') cart[idx].qty++;
      else { cart[idx].qty--; if(cart[idx].qty<=0) cart.splice(idx,1); }
      saveCart(); renderDrawer();
    }));
  }
  renderFoot();
}
function renderFoot(){
  const foot = document.getElementById('drawerFoot');
  foot.innerHTML = `
    <div class="promo-row">
      <input id="promoInput" placeholder="${t('promoPlaceholder')}" value="${promo}">
      <button id="applyPromo">${t('apply')}</button>
    </div>
    <p class="field-label" style="margin-top:0;">${t('tipLabel')}</p>
    <div class="tip-row">
      ${[0,20,40,60].map(v=>`<button class="tip-btn tabular ${tip===v?'active':''}" data-tip="${v}">৳${v}</button>`).join('')}
    </div>
    <div class="row-line"><span>${t('subtotal')}</span><span class="tabular">৳${subtotal()}</span></div>
    ${discount()>0?`<div class="row-line" style="color:var(--olive);"><span>${t('promoLine')}</span><span class="tabular">−৳${discount()}</span></div>`:''}
    <div class="row-line"><span>${t('deliveryFee')}</span><span class="tabular">৳${zoneFee()}</span></div>
    <div class="row-line"><span>${t('riderTip')}</span><span class="tabular">৳${tip}</span></div>
    <div class="row-line" style="font-weight:700;font-size:16px;border-top:1px solid var(--line);padding-top:8px;"><span>${t('total')}</span><span class="tabular">৳${total()}</span></div>
    <button class="checkout-btn" id="goCheckout" ${cart.length===0?'disabled':''}>${t('checkout')}</button>
  `;
  document.getElementById('applyPromo').addEventListener('click', ()=>{
    promo = document.getElementById('promoInput').value.trim().toUpperCase();
    saveCart(); renderFoot();
  });
  foot.querySelectorAll('.tip-btn').forEach(b=>b.addEventListener('click',()=>{ tip=+b.dataset.tip; saveCart(); renderFoot(); }));
  const co = document.getElementById('goCheckout');
  if(co) co.addEventListener('click', renderCheckoutForm);
}
function openDrawer(){ document.getElementById('drawer').classList.add('open'); document.getElementById('drawerOverlay').classList.add('open'); renderDrawer(); }
function closeDrawer(){ document.getElementById('drawer').classList.remove('open'); document.getElementById('drawerOverlay').classList.remove('open'); }
document.getElementById('openBagTop').addEventListener('click', openDrawer);
document.getElementById('closeDrawer').addEventListener('click', closeDrawer);
document.getElementById('drawerOverlay').addEventListener('click', closeDrawer);
document.getElementById('zoneSelect').addEventListener('change', renderFoot);

// ---------- Checkout ----------
function renderCheckoutForm(){
  const body = document.getElementById('drawerBody');
  body.innerHTML = `
    <h3 class="disp" style="margin-top:0;">${t('deliveryDetails')}</h3>
    <input class="co-field" id="coName" placeholder="${t('namePlaceholder')}">
    <input class="co-field" id="coPhone" placeholder="${t('phonePlaceholder')}">
    <textarea class="co-field" id="coAddr" placeholder="${t('addrPlaceholder')}" rows="2"></textarea>
    <p class="field-label" style="margin-top:0;">${t('paymentLabel')}</p>
    <div class="opt-row" id="coPayment">
      <button class="opt sel" data-pay="cod">${t('cod')}</button>
      <button class="opt" data-pay="mb">${t('mb')}</button>
    </div>
  `;
  let payMethod='cod';
  document.getElementById('coPayment').querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('#coPayment .opt').forEach(o=>o.classList.remove('sel')); b.classList.add('sel'); payMethod=b.dataset.pay;
  }));
  const foot = document.getElementById('drawerFoot');
  foot.innerHTML = `
    <div class="row-line" style="font-weight:700;font-size:16px;"><span>${t('totalDue')}</span><span class="tabular">৳${total()}</span></div>
    <button class="checkout-btn" id="placeOrder">${t('placeOrder')}</button>
  `;
  document.getElementById('placeOrder').addEventListener('click', ()=>{
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const addr = document.getElementById('coAddr').value.trim();
    if(!name||!phone||!addr){ alert(t('fillFields')); return; }
    const orderId = 'IHS-' + Math.floor(1000+Math.random()*9000);
    const grandTotal = total();
    const win = new Date(Date.now()+45*60000);
    const winEnd = new Date(Date.now()+65*60000);
    const fmt = d=>d.toLocaleTimeString(LANG==='bn'?'bn-BD':'en-US',{hour:'numeric',minute:'2-digit'});
    const payLabel = payMethod==='cod' ? t('cod') : t('mb');
    body.innerHTML = `
      <div class="receipt">
        <p style="margin:0;color:var(--ink-soft);font-size:13px;">${t('orderConfirmed')}</p>
        <p class="oid">#${orderId}</p>
        <p style="margin:0;">${t('thankYou')(name)}</p>
        <p class="tabular" style="margin:10px 0;">${t('totalPaid')}: ৳${grandTotal} · ${payLabel}</p>
        <p style="font-size:13px;color:var(--ink-soft);">${t('estDelivery')}: ${fmt(win)} – ${fmt(winEnd)}<br>${addr}</p>
      </div>`;
    foot.innerHTML = `<button class="checkout-btn" id="doneBtn">${t('done')}</button>`;
    document.getElementById('doneBtn').addEventListener('click', ()=>{ cart=[]; promo=''; tip=0; saveCart(); closeDrawer(); renderGrid(); });
    cart=[]; saveCart();
  });
}

// ---------- Init ----------
translateStatic();
renderGrid();
updateBagCount();
