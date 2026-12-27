// First-run content. After that everything is edited from /admin.
const u = id => `https://images.unsplash.com/photo-${id}`;
const t = (en, bn) => ({ en, bn });
const fee = t('No visa, no fee', 'ভিসা না হলে ফি নেই');
const charge = t('No visa, no service charge', 'ভিসা না হলে সার্ভিস চার্জ নেই');
const p = (id, type, image, title, short, desc, includes, badge, featured) => ({ id, type, image, title, short, desc, includes, badge: badge || t('', ''), featured: !!featured, visible: true });
const visaInc = t('Document checklist\nForm and file preparation\nSubmission and follow-up', 'কাগজপত্রের তালিকা\nফরম ও ফাইল তৈরি\nজমা দেওয়া ও খোঁজ রাখা');
const ticketInc = t('Tickets on any airline\nOne way or return\nHelp with date changes', 'যেকোনো এয়ারলাইন্সের টিকেট\nওয়ান ওয়ে বা রিটার্ন\nতারিখ বদলাতে সহায়তা');
const visa = (id, img, en, bn, badge, featured, sEn = 'Visa', sBn = 'ভিসা', extra = ['', '']) => p(id, 'visa', u(img), t(en, bn), t(sEn, sBn),
  t(`We check your papers, prepare the ${en} visa file and submit it for you.${extra[0]} Call us to find out which documents you need.`, `আমরা আপনার কাগজপত্র দেখে ${bn} ভিসার ফাইল তৈরি করি এবং জমা দিই।${extra[1]} কী কী কাগজ লাগবে জানতে কল করুন।`), visaInc, badge, featured);
const ticket = (id, img, en, bn, featured) => p(id, 'ticket', u(img), t(en, bn), t('Air tickets', 'এয়ার টিকেট'),
  t(`Tell us when you want to fly to ${en}. We compare the airlines, suggest the best flights for your dates and book the ticket.`, `কবে ${bn} যেতে চান জানান। আমরা বিভিন্ন এয়ারলাইন্স মিলিয়ে আপনার তারিখের জন্য ভালো ফ্লাইট খুঁজে টিকেট করে দিই।`), ticketInc, null, featured);

module.exports = {
  settings: {
    hero: {
      image: u('1573843981267-be1999ff37cd'),
      line1: t('Where will you', 'এ বছর কোথায়'), line2: t('go this year?', 'যেতে চান?'),
      text: t('Tell us the place. We take care of the visa, the ticket and the plan.', 'শুধু জায়গাটা বলুন। ভিসা, টিকেট আর প্ল্যানের দায়িত্ব আমাদের।'),
      button: t('Plan My Trip', 'ট্রিপ প্ল্যান করুন'),
    },
    about: {
      image: u('1436491865332-7a61a109cc05'),
      title: t('About us', 'আমাদের সম্পর্কে'),
      text: t('Easy Fly is a travel agency in Azimpur, Dhaka. We help families, students, workers and first-time flyers with visas, air tickets, Umrah and tours.\nBring us a full plan, or just the name of a place. We check your papers, tell you what is still missing, book the ticket and stay in touch until you fly.', 'ইজি ফ্লাই ঢাকার আজিমপুরের একটি ট্রাভেল এজেন্সি। পরিবার, শিক্ষার্থী, কর্মজীবী কিংবা প্রথমবার বিদেশ যাচ্ছেন, এমন সবাইকে আমরা ভিসা, এয়ার টিকেট, ওমরাহ আর ট্যুরে সহায়তা করি।\nপুরো প্ল্যান নিয়ে আসুন, কিংবা শুধু জায়গার নামটা বলুন। আমরা কাগজপত্র দেখি, কী বাকি আছে জানাই, টিকেট কাটি আর রওনা দেওয়া পর্যন্ত আপনার সাথে যোগাযোগ রাখি।'),
      points: t('Visa, ticket, hotel and tour from one office\nPapers and costs explained before you start\nReach us by phone, WhatsApp or at the office', 'ভিসা, টিকেট, হোটেল ও ট্যুর এক অফিস থেকেই\nশুরুর আগেই কাগজপত্র ও খরচ বুঝিয়ে বলি\nফোন, হোয়াটসঅ্যাপ বা অফিসে এসে কথা বলুন'),
    },
    phone: '01636-000794', whatsapp: '01636-000794', email: 'moxietours597@gmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=61591421256979', messenger: 'https://m.me/61591421256979',
    address: t('Azimpur Adhunik Nagar Market, Lift 2, 3rd floor, Shop 5, Dhaka', 'আজিমপুর আধুনিক নগর মার্কেট, লিফট ২, ৩য় তলা, দোকান ৫, ঢাকা'),
    hours: t('Open every day, 24 hours', 'প্রতিদিন ২৪ ঘণ্টা খোলা'),
  },
  packages: [
    p('umrah', 'umrah', u('1564769625905-50e93615e769'), t('Umrah', 'ওমরাহ'), t('Visa, ticket and hotel', 'ভিসা, টিকেট ও হোটেল'),
      t('Go with a calm mind. We arrange your Umrah visa, air ticket and hotel, and explain every step before you leave. Call us for the current package and dates.', 'নিশ্চিন্ত মনে রওনা দিন। আপনার ওমরাহ ভিসা, এয়ার টিকেট ও হোটেল আমরা ঠিক করি, আর যাওয়ার আগে প্রতিটি ধাপ বুঝিয়ে দিই। এখনকার প্যাকেজ ও তারিখ জানতে কল করুন।'),
      t('Umrah visa\nReturn air ticket\nHotel booking', 'ওমরাহ ভিসা\nরিটার্ন এয়ার টিকেট\nহোটেল বুকিং'), null, true),
    visa('japan', '1490806843957-31f4c9a91c65', 'Japan', 'জাপান', charge, true),
    visa('malaysia', '1596422846543-75c6fc197f07', 'Malaysia', 'মালয়েশিয়া', fee, true),
    ticket('dubai', '1512453979798-5ea266f8880c', 'Dubai', 'দুবাই', true),
    ticket('thailand', '1552465011-b4e21bf6e79a', 'Thailand', 'থাইল্যান্ড', true),
    ticket('singapore', '1525625293386-3f8f99389edd', 'Singapore', 'সিঙ্গাপুর', true),
    visa('philippines', '1518509562904-e7ef99cdcc86', 'Philippines', 'ফিলিপাইন', fee, true, 'Sticker visa', 'স্টিকার ভিসা', [' It takes about 15 working days.', ' সময় লাগে প্রায় ১৫ কার্যদিবস।']),
    visa('maldives', '1573843981267-be1999ff37cd', 'Maldives', 'মালদ্বীপ', fee),
    visa('south-korea', '1517154421773-0529f29ea451', 'South Korea', 'দক্ষিণ কোরিয়া', charge),
    visa('canada', '1503614472-8c93d56e92ce', 'Canada', 'কানাডা', charge),
    ticket('saudi-arabia', '1591604129939-f1efa4d9f7fa', 'Saudi Arabia', 'সৌদি আরব'),
    p('hotel-booking', 'hotel', u('1631049307264-da0ec9d70304'), t('Hotel booking', 'হোটেল বুকিং'), t('A room that fits your trip', 'আপনার ট্রিপের সাথে মানানসই রুম'),
      t('Tell us the city, your dates, how many people are coming and your budget. We suggest hotels that fit and book the room for you.', 'কোন শহর, কবে থেকে কবে, কতজন আর বাজেট কেমন, আমাদের জানান। আমরা মানানসই হোটেল দেখিয়ে আপনার জন্য রুম বুক করে দিই।'),
      t('Hotel choices for your budget\nRoom booking for your dates\nCan be booked together with your air ticket', 'বাজেট অনুযায়ী হোটেলের অপশন\nআপনার তারিখে রুম বুকিং\nএয়ার টিকেটের সাথে একসাথেও বুক করা যায়')),
    p('tour-packages', 'tour', u('1540541338287-41700207dee6'), t('Tour packages', 'ট্যুর প্যাকেজ'), t('Flight, hotel and sightseeing', 'ফ্লাইট, হোটেল ও ঘোরাঘুরি'),
      t('Tell us where you want to go, how many days you have and who is coming. We put the flight, hotel and sightseeing into one plan.', 'কোথায় যেতে চান, কত দিনের জন্য আর কে কে যাবেন জানান। আমরা ফ্লাইট, হোটেল আর ঘোরাঘুরি মিলিয়ে একটা প্ল্যান করে দিই।'),
      t('Air ticket\nHotel booking\nSightseeing plan\nTravel insurance if you want it', 'এয়ার টিকেট\nহোটেল বুকিং\nঘোরাঘুরির প্ল্যান\nচাইলে ট্রাভেল ইন্স্যুরেন্স')),
    p('work-visa', 'work', u('1542296332-2e4473faf563'), t('Work visa', 'ওয়ার্ক ভিসা'), t('Ask us what is open now', 'এখন কোন দেশে সুযোগ আছে জেনে নিন'),
      t('Easy Fly also helps with work visas. The countries and jobs change often, so call us or visit the office to find out what is open now and which papers you need.', 'ইজি ফ্লাই ওয়ার্ক ভিসার কাজেও সহায়তা করে। দেশ আর কাজের ধরন প্রায়ই বদলায়, তাই এখন কোথায় সুযোগ আছে আর কী কী কাগজ লাগবে জানতে কল করুন বা অফিসে আসুন।'),
      t('Current countries and jobs\nDocument checklist\nFile preparation and submission\nAir ticket', 'এখনকার দেশ ও কাজের তথ্য\nকাগজপত্রের তালিকা\nফাইল তৈরি ও জমা দেওয়া\nএয়ার টিকেট')),
  ],
};
