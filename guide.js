// The longer reading on each page: photos, steps, checklists and questions.
// Packages, prices, phone numbers and "About us" text are edited in /admin. This file is general travel help.
const T = (en, bn) => ({ en, bn });
const U = id => `https://images.unsplash.com/photo-${id}`;
const list = (en, bn) => T(en.join('\n'), bn.join('\n'));

// The photo behind each page title.
const HEAD = {
  umrah: U('1589827577276-65d717348780'), visa: U('1581553672347-95d9444c0d2c'), ticket: U('1520437358207-323b43b50729'), hotel: U('1596436889106-be35e843f974'),
  tour: U('1506665531195-3566af2b4dfa'), work: U('1516216628859-9bccecab13ca'), about: U('1630987871777-f7b2d62894d0'), contact: U('1564034503-e7c9edcb420c'), feedback: U('1722477936172-24a6d2b1b5e8'),
};

// kinds: mosaic (photo wall), split (photo beside text), steps, papers (lists side by side), faq, band (wide photo with buttons)
const BLOCKS = {
  umrah: [
    { k: 'mosaic', h: T('Makkah and Madinah', 'মক্কা ও মদিনা'), items: [
      [U('1605553378313-22d0dc541393'), T('Masjid al-Haram', 'মসজিদুল হারাম'), T('The Kaaba stands in the open courtyard where pilgrims make tawaf.', 'খোলা চত্বরের মাঝখানে কাবা শরিফ, যাকে ঘিরে তাওয়াফ করা হয়।')],
      [U('1542521148-51306e7ffc1e'), T('Tawaf at night', 'রাতের তাওয়াফ'), T('The courtyard stays awake all night.', 'সারা রাতই চত্বরে তাওয়াফ চলে।')],
      [U('1704104501136-8f35402af395'), T('Around the Haram', 'হারামের আশপাশ'), T('Many hotels are a walk away.', 'হাঁটার দূরত্বেই অনেক হোটেল।')],
      [U('1765892272462-bad4a8ba0fb9'), T('Masjid an-Nabawi', 'মসজিদে নববী'), T('The green dome in Madinah.', 'মদিনার সবুজ গম্বুজ।')],
      [U('1692977579997-948328cdb7d2'), T('Madinah', 'মদিনা'), T('Most travellers add a few days here.', 'বেশিরভাগ যাত্রী এখানে কয়েক দিন থাকেন।')],
    ] },
    { k: 'steps', tone: 'blue', h: T('Umrah, step by step', 'ধাপে ধাপে ওমরাহ'), items: [
      [T('Ihram', 'ইহরাম'), T('Make the intention and enter ihram before the miqat. On a flight to Jeddah this happens before landing, so wear or carry your ihram.', 'মিকাতের আগেই নিয়ত করে ইহরাম বাঁধতে হয়। জেদ্দার ফ্লাইটে নামার আগেই মিকাত পার হয়, তাই ইহরামের কাপড় পরে নিন বা হাতে রাখুন।')],
      [T('Tawaf', 'তাওয়াফ'), T('Walk around the Kaaba seven times, then pray two rakats.', 'কাবা শরিফ সাতবার প্রদক্ষিণ করে দুই রাকাত নামাজ পড়ুন।')],
      [T("Sa'i", 'সাঈ'), T('Walk seven times between Safa and Marwa.', 'সাফা ও মারওয়ার মাঝে সাতবার যাওয়া-আসা করুন।')],
      [T('Halq or taqsir', 'হলক বা কসর'), T('Shave or trim the hair. Your Umrah is complete and you leave ihram.', 'মাথা মুণ্ডন বা চুল ছোট করলে ওমরাহ শেষ, এরপর ইহরাম খুলে ফেলা যায়।')],
    ] },
    { k: 'split', photo: U('1648737967037-96967e9151b5'), h: T('What to pack', 'সাথে যা নেবেন'), text: T('Travel light. You will walk a lot, and most small things can be bought there.', 'ব্যাগ হালকা রাখুন। অনেক হাঁটতে হবে, আর ছোটখাটো জিনিস সেখানেই কেনা যায়।'), items: list(
      ['Two sets of ihram cloth for men, loose modest clothes for women', 'Soft sandals you have already walked in', 'Soap and shampoo without perfume', 'Your regular medicine with the prescription', 'A small bag for your shoes', 'Copies of your passport and visa'],
      ['পুরুষদের জন্য দুই সেট ইহরামের কাপড়, নারীদের জন্য ঢিলেঢালা পোশাক', 'আগে পরে হেঁটে দেখেছেন এমন নরম স্যান্ডেল', 'সুগন্ধি ছাড়া সাবান ও শ্যাম্পু', 'নিয়মিত ওষুধ, সাথে প্রেসক্রিপশন', 'জুতা রাখার ছোট ব্যাগ', 'পাসপোর্ট ও ভিসার ফটোকপি']) },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('When is a good time to go?', 'কোন সময়ে যাওয়া ভালো?'), T('November to February is cooler. Ramadan is the busiest and usually costs more. Around Hajj, Umrah travel stops for a while.', 'নভেম্বর থেকে ফেব্রুয়ারি গরম কম থাকে। রমজানে ভিড় সবচেয়ে বেশি, খরচও সাধারণত বাড়ে। হজের সময় কিছুদিন ওমরাহ যাত্রা বন্ধ থাকে।')],
      [T('How many days do I need?', 'কত দিন লাগে?'), T('Umrah itself takes a few hours. The length of the trip depends on how long you want to stay in Makkah and Madinah.', 'ওমরাহর কাজ কয়েক ঘণ্টাতেই শেষ হয়। পুরো সফর কত দিনের হবে, তা নির্ভর করে মক্কা ও মদিনায় কত দিন থাকতে চান তার ওপর।')],
      [T('Is visiting Madinah part of Umrah?', 'মদিনায় যাওয়া কি ওমরাহর অংশ?'), T('No, but most travellers visit Masjid an-Nabawi on the same trip. Tell us and we will plan both cities.', 'না, তবে বেশিরভাগ যাত্রী একই সফরে মসজিদে নববী জিয়ারত করেন। জানালে দুই শহর মিলিয়েই প্ল্যান করে দেব।')],
      [T('Do I need a vaccine?', 'টিকা লাগে কি?'), T('The rule changes from time to time. Ask us for the current one before you travel.', 'নিয়ম মাঝে মাঝে বদলায়। যাওয়ার আগে এখনকার নিয়মটা আমাদের কাছে জেনে নিন।')],
    ] },
    { k: 'band', photo: U('1758636697712-1b2791d31f18'), h: T('Ask for the current package and dates', 'এখনকার প্যাকেজ ও তারিখ জেনে নিন') },
  ],
  visa: [
    { k: 'papers', h: T('Papers most embassies ask for', 'বেশিরভাগ দূতাবাস যেসব কাগজ চায়'), text: T('Each country has its own list, and it can change. Start collecting these, and we will tell you exactly what your country needs.', 'প্রতিটা দেশের তালিকা আলাদা, মাঝে মাঝে বদলায়ও। এগুলো জোগাড় শুরু করুন, আপনার দেশের জন্য ঠিক কী কী লাগবে আমরা জানিয়ে দেব।'), cols: [
      [T('Everyone', 'সবার জন্য'), list(['Passport valid for at least 6 more months', 'Old passports, if you have any', 'Recent photos in the size that country asks for', 'Bank statement and solvency certificate', 'National ID or birth certificate'], ['অন্তত ৬ মাস মেয়াদ আছে এমন পাসপোর্ট', 'পুরোনো পাসপোর্ট, থাকলে', 'ওই দেশের মাপে তোলা সাম্প্রতিক ছবি', 'ব্যাংক স্টেটমেন্ট ও সলভেন্সি সার্টিফিকেট', 'জাতীয় পরিচয়পত্র বা জন্মসনদ'])],
      [T('If you have a job', 'চাকরিজীবী হলে'), list(['No objection letter from the office', 'Leave approval', 'Salary certificate or pay slips', 'Office ID card'], ['অফিসের অনাপত্তিপত্র (NOC)', 'ছুটির অনুমোদন', 'বেতনের সনদ বা পে স্লিপ', 'অফিসের আইডি কার্ড'])],
      [T('If you run a business', 'ব্যবসায়ী হলে'), list(['Trade licence', 'Company bank statement', 'Visiting card and letterhead'], ['ট্রেড লাইসেন্স', 'কোম্পানির ব্যাংক স্টেটমেন্ট', 'ভিজিটিং কার্ড ও কোম্পানির প্যাড'])],
      [T('Students and families', 'শিক্ষার্থী ও পরিবার'), list(['Student ID and leave letter', 'Marriage certificate', "Children's birth certificates", "Sponsor's bank papers"], ['স্টুডেন্ট আইডি ও ছুটির চিঠি', 'বিয়ের সনদ', 'সন্তানদের জন্মসনদ', 'যিনি খরচ দেবেন তাঁর ব্যাংকের কাগজ'])],
    ] },
    { k: 'steps', tone: 'yellow', h: T('From first call to passport in hand', 'প্রথম কল থেকে পাসপোর্ট হাতে পাওয়া'), items: [
      [T('Tell us the country', 'দেশের নাম বলুন'), T('Also your travel dates, your work and any earlier visas or refusals.', 'সাথে যাওয়ার তারিখ, পেশা, আর আগে ভিসা পেয়েছেন বা বাতিল হয়েছে কি না।')],
      [T('Bring your papers', 'কাগজপত্র আনুন'), T('We check them and tell you what is missing.', 'আমরা দেখে জানাই কোনটা বাকি আছে।')],
      [T('We prepare the file', 'আমরা ফাইল তৈরি করি'), T('The form is filled in and the papers are put in order.', 'ফরম পূরণ করে কাগজগুলো ঠিকমতো সাজাই।')],
      [T('The embassy decides', 'সিদ্ধান্ত দেয় দূতাবাস'), T('We follow up and tell you when there is news.', 'আমরা খোঁজ রাখি, খবর এলেই জানাই।')],
    ] },
    { k: 'split', flip: true, bad: true, photo: U('1655722725332-9925c96dd627'), h: T('Why visas get refused', 'ভিসা কেন বাতিল হয়'), text: T('Most of these can be fixed before you apply.', 'এর বেশিরভাগই আবেদনের আগে ঠিক করা যায়।'), items: list(
      ['Large, sudden deposits in the bank account', 'Names or dates that do not match between papers', 'No clear reason for the trip', 'Little proof of a job, business or family to return to', 'Hiding an earlier refusal'],
      ['ব্যাংক অ্যাকাউন্টে হঠাৎ বড় অঙ্কের টাকা জমা', 'এক কাগজের সাথে আরেক কাগজের নাম বা তারিখ না মেলা', 'কেন যাচ্ছেন তা পরিষ্কার না থাকা', 'দেশে ফেরার কারণ, যেমন চাকরি, ব্যবসা বা পরিবারের প্রমাণ কম থাকা', 'আগের বাতিলের কথা গোপন করা']) },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('Can you guarantee a visa?', 'ভিসা কি নিশ্চিত করে দেওয়া যায়?'), T('No one can. The embassy makes the decision. A clean and complete file gives you the best chance.', 'কেউই পারে না, সিদ্ধান্ত দূতাবাসের। তবে গোছানো ও সম্পূর্ণ ফাইল থাকলে সম্ভাবনা ভালো থাকে।')],
      [T('How long does it take?', 'কত দিন লাগে?'), T('It depends on the country and the season. Apply a few weeks before you travel, and longer for Canada.', 'দেশ আর মৌসুমের ওপর নির্ভর করে। যাওয়ার কয়েক সপ্তাহ আগে আবেদন করুন, কানাডার জন্য আরও বেশি সময় হাতে রাখুন।')],
      [T('Should I buy the ticket first?', 'আগে কি টিকেট কেটে ফেলব?'), T('Usually it is safer to wait for the visa. Some embassies ask for a flight plan, and we can tell you what they accept.', 'সাধারণত ভিসা পাওয়া পর্যন্ত অপেক্ষা করাই নিরাপদ। কিছু দূতাবাস ফ্লাইটের প্ল্যান দেখতে চায়, কী দিলে চলবে আমরা জানিয়ে দেব।')],
      [T('My visa was refused before. Can I apply again?', 'আগে ভিসা বাতিল হয়েছে, আবার আবেদন করা যাবে?'), T('In most cases, yes. Bring the refusal letter so we can see the reason first.', 'বেশিরভাগ ক্ষেত্রেই যায়। বাতিলের চিঠিটা আনুন, আগে কারণটা দেখে নিই।')],
    ] },
    { k: 'band', photo: U('1499591934245-40b55745b905'), h: T('Not sure which papers you need?', 'কোন কাগজ লাগবে বুঝতে পারছেন না?') },
  ],
  ticket: [
    { k: 'split', photo: U('1490430657723-4d607c1503fc'), h: T('Send us this and we can start', 'এটুকু পাঠালেই কাজ শুরু'), text: T('One WhatsApp message is enough.', 'হোয়াটসঅ্যাপে একটা মেসেজই যথেষ্ট।'), items: list(
      ['Where you are flying from and to', 'Your dates, and whether you can move them a little', 'One way or return', 'How many adults, children and babies', 'Names exactly as they are in the passport', 'How much baggage you need'],
      ['কোথা থেকে কোথায় যাবেন', 'কোন তারিখে, আর এক-দুই দিন এদিক-ওদিক করা যাবে কি না', 'ওয়ান ওয়ে নাকি রিটার্ন', 'কতজন বড়, শিশু ও কোলের বাচ্চা', 'পাসপোর্টে যেভাবে আছে হুবহু সেই নাম', 'কতটুকু ব্যাগেজ লাগবে']) },
    { k: 'mosaic', h: T('Your day at the airport', 'এয়ারপোর্টের দিনটা'), items: [
      [U('1730288278805-42d46b17438d'), T('Come 3 hours early', '৩ ঘণ্টা আগে পৌঁছান'), T('Check-in for international flights closes about an hour before departure.', 'আন্তর্জাতিক ফ্লাইটের চেক-ইন ছাড়ার প্রায় এক ঘণ্টা আগে বন্ধ হয়ে যায়।')],
      [U('1586441133374-ed1cb4007a47'), T('Papers in hand', 'কাগজ হাতে রাখুন'), T('Passport, visa and ticket.', 'পাসপোর্ট, ভিসা ও টিকেট।')],
      [U('1762965119363-af950b523dca'), T('Name on your bag', 'ব্যাগে নাম লিখুন'), T('Add your phone number too.', 'সাথে ফোন নম্বরও।')],
      [U('1603099819827-73cb40db2a8d'), T('Window or aisle?', 'জানালার পাশে নাকি আইলে?'), T('Tell us before we book. Some airlines charge for choosing a seat.', 'বুকিংয়ের আগেই জানান। কিছু এয়ারলাইন্স সিট বাছাইয়ে আলাদা টাকা নেয়।')],
    ] },
    { k: 'papers', tone: 'blue', h: T('What goes in which bag', 'কোন ব্যাগে কী রাখবেন'), cols: [
      [T('Cabin bag', 'হাতের ব্যাগ'), list(['Passport, visa, ticket and money', 'Medicine you may need on the way', 'Power banks and spare batteries', 'Phone, charger and jewellery'], ['পাসপোর্ট, ভিসা, টিকেট ও টাকা', 'পথে লাগতে পারে এমন ওষুধ', 'পাওয়ার ব্যাংক ও বাড়তি ব্যাটারি', 'ফোন, চার্জার ও গয়না'])],
      [T('Checked bag', 'লাগেজ'), list(['Liquids over 100 ml', 'Scissors, knives and tools', 'Clothes and shoes', 'Gifts and packed food'], ['১০০ মিলির বেশি তরল জিনিস', 'কাঁচি, ছুরি ও যন্ত্রপাতি', 'কাপড় ও জুতা', 'উপহার ও প্যাকেট করা খাবার'])],
      [T('Leave at home', 'বাসায় রেখে যান'), list(['Fireworks, gas and fuel', 'Anything a stranger asks you to carry', 'Medicine that is banned where you are going'], ['আতশবাজি, গ্যাস ও জ্বালানি', 'অপরিচিত কেউ বহন করতে দিলে সেই জিনিস', 'যে দেশে যাচ্ছেন সেখানে নিষিদ্ধ ওষুধ'])],
    ] },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('When should I book?', 'কবে টিকেট কাটা ভালো?'), T('Earlier is usually cheaper, most of all around Eid, December and school holidays.', 'আগে কাটলে সাধারণত খরচ কম পড়ে, বিশেষ করে ঈদ, ডিসেম্বর আর স্কুল ছুটির সময়।')],
      [T('Can I change the date later?', 'পরে তারিখ বদলানো যায়?'), T('That depends on the ticket. Some allow it for a fee and some do not. We tell you the rule before you pay.', 'টিকেটের ওপর নির্ভর করে। কোনোটায় ফি দিয়ে বদলানো যায়, কোনোটায় যায় না। টাকা দেওয়ার আগেই নিয়মটা জানিয়ে দিই।')],
      [T('Do I need a visa for a stopover?', 'ট্রানজিটে কি ভিসা লাগে?'), T('Sometimes. It depends on the airport and whether you leave it. Ask us before choosing a route.', 'কখনো কখনো লাগে। কোন এয়ারপোর্ট আর বাইরে বের হবেন কি না, তার ওপর নির্ভর করে। রুট ঠিক করার আগে জেনে নিন।')],
      [T('My name is spelled wrong on the ticket. What now?', 'টিকেটে নামের বানান ভুল, কী করব?'), T('Tell us at once. A small mistake can stop you at check-in, and it is easier to fix early.', 'সাথে সাথে জানান। ছোট ভুলেও চেক-ইনে আটকে যেতে পারেন, আর আগে জানালে ঠিক করা সহজ।')],
    ] },
    { k: 'band', photo: U('1739839100790-05b972aac338'), h: T('Tell us where and when', 'কোথায় আর কবে যাবেন, বলুন') },
  ],
  hotel: [
    { k: 'mosaic', h: T('What kind of stay?', 'কেমন জায়গায় থাকতে চান?'), items: [
      [U('1732817207228-7d53fec17f97'), T('Beach resort', 'সমুদ্রপাড়ের রিসোর্ট'), T('Pool, sea and slow mornings. Good for families and couples.', 'সুইমিং পুল, সমুদ্র আর নিরিবিলি সকাল। পরিবার ও দম্পতিদের জন্য ভালো।')],
      [U('1758193783649-13371d7fb8dd'), T('City hotel', 'শহরের হোটেল'), T('Close to shops and trains.', 'মার্কেট ও ট্রেনের কাছে।')],
      [U('1601999705946-fbf42c3c6c66'), T('Water villa', 'পানির ওপর ভিলা'), T('Steps straight into the sea.', 'সিঁড়ি নামলেই সমুদ্র।')],
      [U('1780776301758-fb71ea0c65b4'), T('Near the Haram', 'হারামের কাছে'), T('For Umrah, a short walk matters most.', 'ওমরাহতে কাছাকাছি থাকাটাই সবচেয়ে জরুরি।')],
      [U('1540304453527-62f979142a17'), T('With breakfast', 'নাশতাসহ'), T('Often worth the small extra.', 'সামান্য বেশি দিয়েও লাভ হয়।')],
    ] },
    { k: 'papers', tone: 'yellow', h: T('Look at these before you choose', 'হোটেল বাছার আগে যা দেখবেন'), cols: [
      [T('Location', 'জায়গা'), list(['How far is it from the places you will visit?', 'Is there a train or bus nearby?', 'Is halal food close by?'], ['যেখানে ঘুরবেন সেখান থেকে কত দূরে?', 'কাছে ট্রেন বা বাস আছে কি?', 'আশপাশে হালাল খাবার পাওয়া যায়?'])],
      [T('Room', 'রুম'), list(['How many beds are there, and how big?', 'Is there a lift?', 'Can a child stay in the same room?'], ['কয়টা বেড, কত বড়?', 'লিফট আছে কি?', 'বাচ্চা একই রুমে থাকতে পারবে?'])],
      [T('Cost', 'খরচ'), list(['Are breakfast and tax included?', 'Is a deposit taken at the desk?', 'What happens if you cancel?'], ['নাশতা ও ট্যাক্স ধরা আছে কি?', 'রিসেপশনে জামানত রাখতে হয়?', 'বাতিল করলে কী হবে?'])],
    ] },
    { k: 'split', flip: true, photo: U('1609602126247-4ab7188b4aa1'), h: T('Tell us five things', 'পাঁচটা জিনিস জানান'), text: T('With these we can send you hotels that fit, not a long list.', 'এগুলো জানলে লম্বা তালিকা না দিয়ে মানানসই কয়েকটা হোটেল পাঠাতে পারি।'), items: list(
      ['City or area', 'Check-in and check-out dates', 'Number of adults and children', 'Budget for one night', 'Anything you must have, such as a kitchen or a sea view'],
      ['শহর বা এলাকা', 'কবে উঠবেন, কবে ছাড়বেন', 'কতজন বড় ও কতজন শিশু', 'এক রাতের বাজেট', 'যা থাকতেই হবে, যেমন রান্নাঘর বা সমুদ্র দেখা যায় এমন রুম']) },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('What time can I check in?', 'কয়টায় রুমে ওঠা যায়?'), T('Most hotels give the room from 2 or 3 pm and want it back by 11 am or noon. If you land early, we can ask the hotel.', 'বেশিরভাগ হোটেলে দুপুর ২টা বা ৩টা থেকে রুম দেয়, আর ছাড়তে হয় বেলা ১১টা বা ১২টার মধ্যে। আগে পৌঁছালে আমরা হোটেলে কথা বলে দেখতে পারি।')],
      [T('Can I cancel a booking?', 'বুকিং বাতিল করা যায়?'), T('Some rooms can be cancelled free until a certain date and some cannot. We tell you which one you are booking.', 'কিছু রুম নির্দিষ্ট তারিখ পর্যন্ত বিনা খরচে বাতিল করা যায়, কিছু যায় না। কোনটা বুক করছেন, আগেই জানিয়ে দিই।')],
      [T('Can you book the flight too?', 'ফ্লাইটও কি বুক করে দেন?'), T('Yes. It is easier to match the dates when both are planned together.', 'হ্যাঁ। একসাথে প্ল্যান করলে তারিখ মেলানো সহজ হয়।')],
    ] },
    { k: 'band', photo: U('1584132869994-873f9363a562'), h: T('Which city are you staying in?', 'কোন শহরে থাকবেন?') },
  ],
  tour: [
    { k: 'mosaic', h: T('Trip ideas', 'কোথায় যেতে পারেন'), text: T('These are ideas to start from. We build the plan around your days and budget.', 'এগুলো শুরু করার মতো কিছু আইডিয়া। আপনার সময় আর বাজেট ধরে আমরা প্ল্যান সাজাই।'), items: [
      [U('1607849989943-ce7e68a11ff0'), T('Maldives', 'মালদ্বীপ'), T('4 to 5 days. Sandbanks, snorkelling and quiet islands.', '৪ থেকে ৫ দিন। বালুচর, স্নরকেলিং আর নিরিবিলি দ্বীপ।')],
      [U('1673627114937-ca220aad736d'), T('Thailand', 'থাইল্যান্ড'), T('5 to 7 days', '৫ থেকে ৭ দিন')],
      [U('1558005530-a7958896ec60'), T('Bali', 'বালি'), T('5 to 6 days', '৫ থেকে ৬ দিন')],
      [U('1763965368246-5e89755e4455'), T('Istanbul', 'ইস্তাম্বুল'), T('5 to 7 days. Mosques, bazaars and the Bosphorus.', '৫ থেকে ৭ দিন। মসজিদ, বাজার আর বসফরাস।')],
      [U('1738858462298-b7ce2539b387'), T("Cox's Bazar", 'কক্সবাজার'), T('2 to 3 days. No visa, just the sea.', '২ থেকে ৩ দিন। ভিসার ঝামেলা নেই, শুধু সমুদ্র।')],
      [U('1577931683033-1059552104e0'), T('Kuala Lumpur', 'কুয়ালালামপুর'), T('4 to 5 days. Easy with children.', '৪ থেকে ৫ দিন। বাচ্চাদের নিয়েও সহজ।')],
    ] },
    { k: 'steps', tone: 'blue', h: T('How we plan it', 'যেভাবে প্ল্যান করি'), items: [
      [T('You tell us', 'আপনি বলেন'), T('Where, how many days, who is coming and a rough budget.', 'কোথায়, কত দিন, কে কে যাবেন আর মোটামুটি বাজেট।')],
      [T('We suggest a plan', 'আমরা প্ল্যান দিই'), T('Flights, hotels and what to see on each day.', 'ফ্লাইট, হোটেল আর কোন দিন কী দেখবেন।')],
      [T('You change it', 'আপনি বদলান'), T('Slower days, another hotel or an extra city.', 'একটু ধীর গতি, অন্য হোটেল বা আরেকটা শহর।')],
      [T('We book it', 'আমরা বুক করি'), T('You get the visa steps, tickets and hotel details together.', 'ভিসার ধাপ, টিকেট আর হোটেলের তথ্য একসাথে পেয়ে যান।')],
    ] },
    { k: 'split', photo: U('1488646953014-85cb44e25828'), h: T('Who is coming with you?', 'সাথে কে কে যাচ্ছেন?'), text: T('A good plan depends on the people in it.', 'কারা যাচ্ছেন, তার ওপরই প্ল্যান নির্ভর করে।'), items: list(
      ['Families: short travel days, a pool and food children eat', 'Couples: fewer places and nicer rooms', 'Friends: more activities and shared costs', 'Parents: lifts, less walking and rest in the afternoon', 'Office groups: one bus, one hotel and a fixed budget'],
      ['পরিবার: কম সময়ের যাত্রা, সুইমিং পুল, বাচ্চাদের পছন্দের খাবার', 'দম্পতি: কম জায়গা, ভালো রুম', 'বন্ধুরা: বেশি অ্যাক্টিভিটি, খরচ ভাগাভাগি', 'বাবা-মা: লিফট, কম হাঁটা, দুপুরে বিশ্রাম', 'অফিস গ্রুপ: এক বাস, এক হোটেল, নির্দিষ্ট বাজেট']) },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('Can I travel without a group?', 'গ্রুপ ছাড়া যাওয়া যায়?'), T('Yes. We can plan a trip for one person, a couple or a family on your own dates.', 'হ্যাঁ। একজন, দম্পতি বা পরিবারের জন্য আপনার পছন্দের তারিখেই প্ল্যান করা যায়।')],
      [T('Is the visa part of the tour?', 'ট্যুরের মধ্যে কি ভিসা থাকে?'), T('We can handle the visa along with the tour. The visa fee depends on the country, so we show it separately.', 'ট্যুরের সাথে ভিসার কাজও করে দিতে পারি। ভিসা ফি দেশভেদে আলাদা, তাই সেটা আলাদা করে দেখাই।')],
      [T('Do I need travel insurance?', 'ট্রাভেল ইন্স্যুরেন্স লাগে?'), T('Some countries ask for it. It is a good idea for every trip, because hospital costs abroad are high.', 'কিছু দেশে বাধ্যতামূলক। বিদেশে চিকিৎসার খরচ বেশি, তাই সব ট্রিপেই নেওয়া ভালো।')],
    ] },
    { k: 'band', photo: U('1762961881563-66852e1e4527'), h: T('Have a place in mind?', 'কোনো জায়গা মাথায় আছে?') },
  ],
  work: [
    { k: 'mosaic', h: T('Work people go abroad for', 'যেসব কাজে মানুষ বিদেশে যান'), text: T('Openings change by country and month. Ask us what is available now.', 'কোন দেশে কোন কাজের সুযোগ আছে, তা মাসে মাসে বদলায়। এখন কী আছে জেনে নিন।'), items: [
      [U('1628147529780-36964fbb8d54'), T('Construction', 'নির্মাণকাজ'), T('Mason, steel fixer, painter, electrician, plumber and helper.', 'রাজমিস্ত্রি, রড মিস্ত্রি, রংমিস্ত্রি, ইলেকট্রিশিয়ান, প্লাম্বার ও হেলপার।')],
      [U('1561122081-93804a02e08e'), T('Hotel and restaurant', 'হোটেল ও রেস্টুরেন্ট'), T('Cook, waiter and cleaner.', 'বাবুর্চি, ওয়েটার ও ক্লিনার।')],
      [U('1586528116311-ad8dd3c8310d'), T('Warehouse', 'গুদাম'), T('Packing and loading.', 'প্যাকিং ও লোডিং।')],
      [U('1714562377019-e6d03ea94ba2'), T('Factory and site work', 'কারখানা ও সাইটের কাজ'), T('Skill certificates help you here.', 'এখানে দক্ষতার সনদ থাকলে সুবিধা হয়।')],
    ] },
    { k: 'steps', tone: 'blue', h: T('What usually happens', 'সাধারণত যা যা করতে হয়'), items: [
      [T('Talk first', 'আগে কথা বলুন'), T('Tell us your work, experience and the country you have in mind.', 'কী কাজ জানেন, কত দিনের অভিজ্ঞতা আর কোন দেশে যেতে চান বলুন।')],
      [T('Papers and medical', 'কাগজপত্র ও মেডিকেল'), T('Passport, photos, certificates and a medical test if the country asks for one.', 'পাসপোর্ট, ছবি, সনদ, আর দেশের নিয়মে লাগলে মেডিকেল পরীক্ষা।')],
      [T('Contract and visa', 'চুক্তি ও ভিসা'), T('Read the salary, hours, housing and contract length before you sign.', 'সই করার আগে বেতন, কত ঘণ্টা কাজ, থাকার ব্যবস্থা আর চুক্তির মেয়াদ পড়ে নিন।')],
      [T('Clearance and flight', 'ছাড়পত্র ও ফ্লাইট'), T('Workers from Bangladesh need BMET clearance before they fly.', 'বাংলাদেশ থেকে কাজে যেতে হলে ফ্লাইটের আগে BMET-এর ছাড়পত্র লাগে।')],
    ] },
    { k: 'split', photo: U('1450101499163-c8848c66ca85'), h: T('Keep yourself safe', 'প্রতারণা থেকে বাঁচুন'), text: T('These apply whoever you go through.', 'যার মাধ্যমেই যান না কেন, এগুলো মেনে চলুন।'), items: list(
      ['Take a receipt every time you pay', 'Never travel for work on a tourist visa', 'Get the contract in a language you can read', 'Check the employer and the recruiting licence', 'Leave copies of your passport, visa and contract with your family', 'Do not trust anyone who promises a visa in a few days'],
      ['যতবার টাকা দেবেন, ততবার রসিদ নিন', 'টুরিস্ট ভিসায় কাজ করতে যাবেন না', 'যে ভাষা পড়তে পারেন, সেই ভাষায় চুক্তিপত্র নিন', 'নিয়োগকর্তা ও রিক্রুটিং লাইসেন্স যাচাই করুন', 'পাসপোর্ট, ভিসা ও চুক্তির কপি পরিবারের কাছে রেখে যান', 'কয়েক দিনেই ভিসার নিশ্চয়তা দিলে বিশ্বাস করবেন না']) },
    { k: 'faq', h: T('Common questions', 'যা অনেকে জানতে চান'), items: [
      [T('Which country is open now?', 'এখন কোন দেশে সুযোগ আছে?'), T('It changes often, so we do not list it here. Call or message us for the current answer.', 'ঘন ঘন বদলায়, তাই এখানে লিখে রাখি না। এখনকার খবর জানতে কল বা মেসেজ করুন।')],
      [T('I have no experience. Can I go?', 'অভিজ্ঞতা নেই, যেতে পারব?'), T('Some helper and cleaning jobs do not ask for it. A short training course gives you better choices.', 'হেলপার বা ক্লিনারের কিছু কাজে অভিজ্ঞতা লাগে না। তবে ছোট একটা ট্রেনিং করা থাকলে ভালো কাজ পাওয়ার সুযোগ বাড়ে।')],
      [T('What should I bring to the office?', 'অফিসে আসার সময় কী আনব?'), T('Your passport, national ID, photos and any work or training certificates.', 'পাসপোর্ট, জাতীয় পরিচয়পত্র, ছবি আর কাজ বা ট্রেনিংয়ের সনদ থাকলে সেটা।')],
    ] },
    { k: 'band', photo: U('1586528116022-aeda1613c63d'), h: T('Ask what is open this month', 'এই মাসে কোথায় সুযোগ আছে জেনে নিন') },
  ],
  about: [
    { k: 'mosaic', h: T('What people come to us for', 'মানুষ যেসব কাজে আসেন'), items: [
      [U('1591604157118-b94e2684f857'), T('Umrah', 'ওমরাহ'), T('Parents, couples and whole families going together.', 'বাবা-মা, দম্পতি, আবার পুরো পরিবার একসাথে।')],
      [U('1532188142562-df556b861e6a'), T('Visa', 'ভিসা'), T('A file that is complete the first time.', 'প্রথমবারেই গোছানো ফাইল।')],
      [U('1704823825667-889c539110a2'), T('Air tickets', 'এয়ার টিকেট'), T('Dates that suit you.', 'সুবিধামতো তারিখে।')],
      [U('1609601540898-52ca92508901'), T('Tours and hotels', 'ট্যুর ও হোটেল'), T('Holidays planned around your days off.', 'ছুটির দিন ধরে ঘোরার প্ল্যান।')],
    ] },
    { k: 'steps', tone: 'yellow', h: T('How we work with you', 'আমরা যেভাবে কাজ করি'), items: [
      [T('We listen', 'আগে শুনি'), T('Where you want to go, why, and what worries you about it.', 'কোথায় যেতে চান, কেন, আর কী নিয়ে চিন্তায় আছেন।')],
      [T('We tell you plainly', 'খোলাখুলি বলি'), T('What it needs, what it may cost and what could go wrong.', 'কী লাগবে, কেমন খরচ হতে পারে, কোথায় সমস্যা হতে পারে।')],
      [T('We do the paperwork', 'কাগজের কাজ করি'), T('Forms, bookings and follow-up, while you get ready.', 'ফরম, বুকিং আর খোঁজখবর আমরা দেখি, আপনি প্রস্তুতি নিন।')],
      [T('We stay reachable', 'যোগাযোগে থাকি'), T('Call or message if your plan changes.', 'প্ল্যান বদলালে কল বা মেসেজ করুন।')],
    ] },
    { k: 'split', flip: true, photo: U('1565728744382-61accd4aa148'), h: T('First trip abroad?', 'প্রথমবার বিদেশে যাচ্ছেন?'), text: T('You do not need to know anything before you come. Ask us the small things too.', 'আগে থেকে কিছু জানা না থাকলেও সমস্যা নেই। ছোট ছোট প্রশ্নও করুন।'), items: list(
      ['How to get a passport ready for travel', 'How to fill in the arrival card', 'What to say at immigration', 'How to change flights in another airport'],
      ['যাওয়ার আগে পাসপোর্টে কী কী দেখে নিতে হয়', 'অ্যারাইভাল কার্ড কীভাবে পূরণ করতে হয়', 'ইমিগ্রেশনে কী বলতে হয়', 'অন্য এয়ারপোর্টে কীভাবে ফ্লাইট বদলাতে হয়']) },
    { k: 'band', photo: U('1530521954074-e64f6810b32d'), h: T('Come and talk to us', 'আসুন, কথা বলি') },
  ],
  contact: [
    { k: 'split', photo: U('1546795729-f3a5d42087f5'), h: T('Keep these ready', 'এগুলো হাতের কাছে রাখুন'), text: T('Then one call is usually enough to get started.', 'তাহলে সাধারণত এক কলেই কাজ শুরু করা যায়।'), items: list(
      ['Where you want to go', 'Your dates, even if they are not final', 'How many people are travelling', 'When your passport expires', 'Your budget, if you have one in mind'],
      ['কোথায় যেতে চান', 'কবে যাবেন, পাকা না হলেও চলবে', 'কতজন যাচ্ছেন', 'পাসপোর্টের মেয়াদ কবে শেষ', 'বাজেট, ঠিক করা থাকলে']) },
    { k: 'papers', tone: 'yellow', h: T('Which way is best?', 'কীভাবে যোগাযোগ করলে ভালো?'), cols: [
      [T('Call', 'কল'), list(['Your trip is soon', 'You have many questions', 'You would rather talk than type'], ['যাওয়ার তারিখ কাছে', 'অনেক প্রশ্ন আছে', 'লেখার চেয়ে কথা বলা সহজ লাগে'])],
      [T('WhatsApp', 'হোয়াটসঅ্যাপ'), list(['You want to send a photo of your papers', 'You are asking about ticket dates', 'You are outside Bangladesh'], ['কাগজপত্রের ছবি পাঠাতে চান', 'টিকেটের তারিখ জানতে চান', 'দেশের বাইরে আছেন'])],
      [T('Visit the office', 'অফিসে আসুন'), list(['You are submitting a visa file', 'You want to plan Umrah with your family', 'We are in Azimpur, not far from Lalbagh Fort'], ['ভিসার ফাইল জমা দেবেন', 'পরিবার নিয়ে ওমরাহর প্ল্যান করবেন', 'আমরা আজিমপুরে, লালবাগ কেল্লা থেকে বেশি দূরে না'])],
    ] },
  ],
};

// Extra reading for the starting packages: three places, then money, clock and season. Packages added later simply go without it.
const place = (id, en, bn, tEn, tBn) => [U(id), T(en, bn), T(tEn, tBn)];
const PLACES = {
  japan: { see: [place('1549693578-d683be217e58', 'Tokyo', 'টোকিও', 'Shibuya crossing, busy markets and food on every corner.', 'শিবুয়া ক্রসিং, জমজমাট মার্কেট আর মোড়ে মোড়ে খাবার।'), place('1720573167086-7bdd1eb9a501', 'Kyoto', 'কিয়োটো', 'Old wooden streets, temples and gardens.', 'কাঠের পুরোনো গলি, মন্দির আর বাগান।'), place('1680061337399-a175cebe51b1', 'Osaka', 'ওসাকা', 'The castle in cherry blossom season.', 'চেরি ফুলের মৌসুমে ওসাকা দুর্গ।')], money: T('Japanese yen', 'জাপানি ইয়েন'), clock: T('3 hours ahead of Dhaka', 'ঢাকার চেয়ে ৩ ঘণ্টা এগিয়ে'), season: T('March to May, September to November', 'মার্চ থেকে মে, সেপ্টেম্বর থেকে নভেম্বর') },
  malaysia: { see: [place('1592723905426-1181bf431d3a', 'Kuala Lumpur', 'কুয়ালালামপুর', 'The Petronas Towers and easy city trains.', 'পেট্রোনাস টাওয়ার আর সহজ মেট্রো।'), place('1570533459920-076b827c7b69', 'Langkawi', 'লংকাউই', 'Palm beaches and boat trips.', 'নারকেল গাছে ঘেরা সৈকত আর নৌকাভ্রমণ।'), place('1651607770337-2b3c011c4322', 'Batu Caves', 'বাতু কেভস', 'A long climb to a temple inside a cave.', 'লম্বা সিঁড়ি বেয়ে গুহার ভেতরের মন্দির।')], money: T('Malaysian ringgit', 'মালয়েশিয়ান রিঙ্গিত'), clock: T('2 hours ahead of Dhaka', 'ঢাকার চেয়ে ২ ঘণ্টা এগিয়ে'), season: T('Warm all year. December to March is drier on the west coast.', 'সারা বছরই গরম। পশ্চিম উপকূলে ডিসেম্বর থেকে মার্চ বৃষ্টি কম।') },
  dubai: { see: [place('1722502831583-b4e93ecc6027', 'Dubai Marina', 'দুবাই মেরিনা', 'Boats, towers and an evening walk by the water.', 'নৌকা, উঁচু টাওয়ার আর পানির ধারে বিকেলের হাঁটা।'), place('1624062999726-083e5268525d', 'Desert safari', 'ডেজার্ট সাফারি', 'A drive over the dunes before sunset.', 'সূর্য ডোবার আগে বালির পাহাড়ে গাড়ি চড়া।'), place('1619729239841-d7354ebf9bb3', 'Abu Dhabi', 'আবুধাবি', 'Sheikh Zayed Grand Mosque, a day trip from Dubai.', 'শেখ জায়েদ গ্র্যান্ড মসজিদ, দুবাই থেকে দিনে গিয়ে দিনেই ফেরা যায়।')], money: T('UAE dirham', 'ইউএই দিরহাম'), clock: T('2 hours behind Dhaka', 'ঢাকার চেয়ে ২ ঘণ্টা পিছিয়ে'), season: T('November to March', 'নভেম্বর থেকে মার্চ') },
  thailand: { see: [place('1613672803979-a6edfc5a179b', 'Bangkok', 'ব্যাংকক', 'Wat Arun by the river, markets and malls.', 'নদীর ধারে ওয়াত অরুণ, মার্কেট আর শপিং মল।'), place('1673627114937-ca220aad736d', 'Phi Phi Islands', 'ফি ফি দ্বীপ', 'Long-tail boats under green cliffs.', 'সবুজ পাহাড়ের নিচে লম্বা লেজের নৌকা।'), place('1586098311577-520120ba3df3', 'Grand Palace', 'গ্র্যান্ড প্যালেস', 'Golden roofs in old Bangkok. Dress modestly.', 'পুরোনো ব্যাংককের সোনালি ছাদ। শালীন পোশাক পরে যেতে হয়।')], money: T('Thai baht', 'থাই বাত'), clock: T('1 hour ahead of Dhaka', 'ঢাকার চেয়ে ১ ঘণ্টা এগিয়ে'), season: T('November to February', 'নভেম্বর থেকে ফেব্রুয়ারি') },
  singapore: { see: [place('1600664356348-10686526af4f', 'Merlion Park', 'মারলায়ন পার্ক', 'The lion statue that every visitor photographs.', 'সিংহের যে মূর্তির সামনে সবাই ছবি তোলে।'), place('1558289675-f8a783516e7b', 'Gardens by the Bay', 'গার্ডেনস বাই দ্য বে', 'Giant steel trees that light up at night.', 'রাতে আলো জ্বলে ওঠা বিশাল স্টিলের গাছ।'), place('1496939376851-89342e90adcd', 'Marina Bay', 'মেরিনা বে', 'The skyline across the water after dark.', 'সন্ধ্যার পর পানির ওপারে শহরের আলো।')], money: T('Singapore dollar', 'সিঙ্গাপুর ডলার'), clock: T('2 hours ahead of Dhaka', 'ঢাকার চেয়ে ২ ঘণ্টা এগিয়ে'), season: T('Warm all year, with short showers', 'সারা বছরই গরম, মাঝে মাঝে অল্প বৃষ্টি') },
  philippines: { see: [place('1714707839215-23b307338d1a', 'El Nido, Palawan', 'এল নিদো, পালাওয়ান', 'Limestone cliffs and clear lagoons by boat.', 'চুনাপাথরের পাহাড় আর স্বচ্ছ লেগুন, নৌকায় ঘোরা।'), place('1728042743743-e2a2abf35c47', 'Chocolate Hills, Bohol', 'চকলেট হিলস, বোহোল', 'Hundreds of round hills that turn brown in the dry season.', 'শত শত গোল পাহাড়, শুকনো মৌসুমে বাদামি হয়ে যায়।'), place('1771533679967-1b6f3a10be02', 'Island hopping', 'দ্বীপ থেকে দ্বীপে', 'Small boats go from beach to beach all day.', 'ছোট নৌকায় সারা দিন এক সৈকত থেকে আরেক সৈকত।')], money: T('Philippine peso', 'ফিলিপাইন পেসো'), clock: T('2 hours ahead of Dhaka', 'ঢাকার চেয়ে ২ ঘণ্টা এগিয়ে'), season: T('December to May', 'ডিসেম্বর থেকে মে') },
  maldives: { see: [place('1762961881563-66852e1e4527', 'Sandbanks', 'বালুচর', 'White sand in the middle of the sea.', 'সমুদ্রের মাঝখানে সাদা বালুর চর।'), place('1662792721650-545a15f07ff6', 'Resort islands', 'রিসোর্ট দ্বীপ', 'One island, one resort.', 'একটা দ্বীপে একটাই রিসোর্ট।'), place('1643856555886-76dca68e5322', 'Local islands', 'স্থানীয় দ্বীপ', 'Guesthouses that cost much less than resorts.', 'গেস্টহাউসে থাকা যায় রিসোর্টের চেয়ে অনেক কম খরচে।')], money: T('Maldivian rufiyaa. US dollars are widely accepted.', 'মালদ্বীপের রুফিয়া। ডলারও প্রায় সবখানে চলে।'), clock: T('1 hour behind Dhaka', 'ঢাকার চেয়ে ১ ঘণ্টা পিছিয়ে'), season: T('December to April', 'ডিসেম্বর থেকে এপ্রিল') },
  'south-korea': { see: [place('1638964663550-e2123ac8900b', 'Gyeongbokgung, Seoul', 'গিয়ংবকগুং, সিউল', 'The great palace in the middle of the city.', 'শহরের মাঝখানে বিশাল রাজপ্রাসাদ।'), place('1672671187899-a10f547341f1', 'Gamcheon, Busan', 'গামচন, বুসান', 'A hillside village painted in bright colours.', 'পাহাড়ের গায়ে রঙিন বাড়ির গ্রাম।'), place('1638591751482-1a7d27fcea15', 'Busan beach', 'বুসান সৈকত', 'City towers right behind the sand.', 'বালুর ঠিক পেছনেই শহরের উঁচু টাওয়ার।')], money: T('South Korean won', 'কোরিয়ান উওন'), clock: T('3 hours ahead of Dhaka', 'ঢাকার চেয়ে ৩ ঘণ্টা এগিয়ে'), season: T('April, May, September and October', 'এপ্রিল, মে, সেপ্টেম্বর ও অক্টোবর') },
  canada: { see: [place('1594741873407-c292ca075f8b', 'Lake Louise', 'লেক লুইস', 'Green-blue water under snowy mountains.', 'বরফঢাকা পাহাড়ের নিচে নীলচে সবুজ পানি।'), place('1507992781348-310259076fe0', 'Toronto', 'টরন্টো', 'The CN Tower and a large Bangladeshi community.', 'সিএন টাওয়ার আর অনেক বাংলাদেশির বসবাস।'), place('1756493663589-bee75289e72e', 'Banff', 'বানফ', 'Mountain roads, hiking and winter skiing.', 'পাহাড়ি রাস্তা, হাইকিং আর শীতে স্কি।')], money: T('Canadian dollar', 'কানাডিয়ান ডলার'), clock: T('Toronto is 10 or 11 hours behind Dhaka', 'টরন্টো ঢাকার চেয়ে ১০ বা ১১ ঘণ্টা পিছিয়ে'), season: T('June to September. For snow, December to March.', 'জুন থেকে সেপ্টেম্বর। বরফ দেখতে চাইলে ডিসেম্বর থেকে মার্চ।') },
  'saudi-arabia': { see: [place('1785087363369-f07860094165', 'Jeddah', 'জেদ্দা', 'A long walk by the Red Sea.', 'লোহিত সাগরের ধারে লম্বা হাঁটার পথ।'), place('1694018359679-49465b4c0d61', 'Riyadh', 'রিয়াদ', 'Kingdom Tower and the business district.', 'কিংডম টাওয়ার আর ব্যবসাকেন্দ্র।'), place('1765892272462-bad4a8ba0fb9', 'Madinah', 'মদিনা', 'Masjid an-Nabawi and its green dome.', 'মসজিদে নববী আর সবুজ গম্বুজ।')], money: T('Saudi riyal', 'সৌদি রিয়াল'), clock: T('3 hours behind Dhaka', 'ঢাকার চেয়ে ৩ ঘণ্টা পিছিয়ে'), season: T('November to February', 'নভেম্বর থেকে ফেব্রুয়ারি') },
};
module.exports = { HEAD, BLOCKS, PLACES };
