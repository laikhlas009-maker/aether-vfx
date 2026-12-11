import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const I18N = {
  en: {
    brand_sub: 'Real Bus & Seat Booking',
    eyebrow: '● LIVE SEAT AVAILABILITY & REAL BUS PREVIEW',
    hero_title: 'Book Your Bus Seat Easily. Inspect the Real Bus.',
    hero_desc: 'Choose your route, see the real bus exterior, inside cabin, and driver cockpit, and pick your exact seat in seconds.',
    step1: 'Pick Route',
    step2: 'View Real Bus',
    step3: 'Select Seat',
    step4: 'Get E-Ticket',
    popular: 'Popular:',
    search_heading: 'Search Buses',
    live_badge: 'LIVE SEATS',
    from_label: 'From City',
    to_label: 'To City',
    date_label: 'Journey Date',
    bus_type_label: 'Bus Type',
    opt_all: 'All Buses',
    opt_seater: 'AC Seater',
    opt_sleeper: 'AC Sleeper',
    opt_volvo: 'Volvo Multi-Axle',
    search_btn: 'SEARCH BUSES →',
    footer_left: 'AETHER BUS • SAFE & VERIFIED COACHES',
    footer_right: '24/7 LIVE SUPPORT',
    cam_ext: 'Exterior',
    cam_cabin: '360° Cabin',
    cam_driver: '360° Cockpit',
    hint_drag: 'Drag anywhere to rotate 360°',
    hint_tap: 'Select your seat on the right',
    lower_deck: 'Lower Deck',
    upper_deck: 'Upper Deck',
    lg_avail: 'Available',
    lg_sel: 'Selected',
    lg_booked: 'Booked',
    boarding_label: 'Boarding Point',
    pax_label: 'Passenger Name',
    phone_label: 'Mobile Number (WhatsApp Ticket)',
    fare_seats: 'Selected Seats',
    fare_base: 'Base Fare',
    fare_gst: 'GST (5%)',
    fare_total: 'Total Payable',
    select_seat_btn: 'Select a Seat to Continue',
    confirm_btn: 'Confirm & Get E-Ticket',
    ticket_confirmed: '● BOOKING CONFIRMED',
    book_another: 'Book Another Seat',
    buses_avail: 'Buses Available',
    seats_left: 'seats left',
    select_seats_cta: 'View Real Bus & Book',
    spin_on: '360° Auto-Spin: ON',
    spin_off: '360° Auto-Spin: OFF',
    none: 'None',
    pax_placeholder: 'e.g. Rohit Kumar'
  },
  bn: {
    brand_sub: 'রিয়েল বাস ও সিট বুকিং',
    eyebrow: '● লাইভ সিট ও রিয়েল বাস প্রিভিউ',
    hero_title: 'সহজেই বাসের সিট বুক করুন। আসল বাস দেখে নিন।',
    hero_desc: 'আপনার রুট বেছে নিন, আসল বাসের বাইরে, ভেতরের কেবিন ও ড্রাইভার ককপিট দেখুন এবং কয়েক সেকেন্ডেই পছন্দের সিট বুক করুন।',
    step1: 'রুট বাছুন',
    step2: 'রিয়েল বাস দেখুন',
    step3: 'সিট বাছুন',
    step4: 'ই-টিকিট পান',
    popular: 'জনপ্রিয়:',
    search_heading: 'বাস খুঁজুন',
    live_badge: 'লাইভ সিট',
    from_label: 'কোথা থেকে',
    to_label: 'কোথায় যাবেন',
    date_label: 'যাত্রার তারিখ',
    bus_type_label: 'বাসের ধরন',
    opt_all: 'সব বাস',
    opt_seater: 'এসি সিটার',
    opt_sleeper: 'এসি স্লিপার',
    opt_volvo: 'ভলভো মাল্টি-অ্যাক্সেল',
    search_btn: 'বাস খুঁজুন →',
    footer_left: 'এথার বাস • নিরাপদ ও ভেরিফায়েড কোচ',
    footer_right: '২৪/৭ লাইভ সাপোর্ট',
    cam_ext: 'এক্সটিরিয়র',
    cam_cabin: 'ভেতরের কেবিন',
    cam_driver: 'ড্রাইভার ভিউ',
    hint_drag: 'সোয়াইপ করুন বা থাম্বনেইলে ট্যাপ করুন',
    hint_tap: 'ডানদিকে সিট বাছুন',
    lower_deck: 'নিচের ডেক',
    upper_deck: 'উপরের ডেক',
    lg_avail: 'খালি আছে',
    lg_sel: 'সিলেক্ট করা',
    lg_booked: 'বুক হয়ে গেছে',
    boarding_label: 'বোর্ডিং পয়েন্ট',
    pax_label: 'যাত্রীর নাম',
    phone_label: 'মোবাইল নম্বর (হোয়াটসঅ্যাপ টিকিট)',
    fare_seats: 'বাছাই করা সিট',
    fare_base: 'মূল ভাড়া',
    fare_gst: 'জিএসটি (৫%)',
    fare_total: 'মোট ভাড়া',
    select_seat_btn: 'এগিয়ে যেতে সিট বাছুন',
    confirm_btn: 'কনফার্ম করুন ও ই-টিকিট নিন',
    ticket_confirmed: '● বুকিং কনফার্ম হয়েছে',
    book_another: 'আরেকটি সিট বুক করুন',
    buses_avail: 'টি বাস পাওয়া গেছে',
    seats_left: 'টি সিট বাকি',
    select_seats_cta: 'রিয়েল বাস দেখুন ও বুক করুন',
    spin_on: '৩৬০° অটো-স্পিন: চালু',
    spin_off: '৩৬০° অটো-স্পিন: বন্ধ',
    none: 'কোনোটিই নয়',
    pax_placeholder: 'যেমন: রোহিত কুমার'
  },
  hi: {
    brand_sub: 'रियल बस और सीट बुकिंग',
    eyebrow: '● लाइव सीट उपलब्धता और रियल बस प्रीव्यू',
    hero_title: 'आसानी से बस सीट बुक करें। असली बस देखें।',
    hero_desc: 'अपना रूट चुनें, असली बस का बाहर, अंदर का केबिन और ड्राइवर कॉकपिट देखें, और कुछ ही सेकंड में अपनी पसंदीदा सीट बुक करें।',
    step1: 'रूट चुनें',
    step2: 'रियल बस देखें',
    step3: 'सीट चुनें',
    step4: 'ई-टिकट पाएं',
    popular: 'लोकप्रिय:',
    search_heading: 'बस खोजें',
    live_badge: 'लाइव सीटें',
    from_label: 'कहाँ से',
    to_label: 'कहाँ तक',
    date_label: 'यात्रा की तारीख',
    bus_type_label: 'बस का प्रकार',
    opt_all: 'सभी बसें',
    opt_seater: 'एसी सीटर',
    opt_sleeper: 'एसी स्लीपर',
    opt_volvo: 'वोल्वो मल्टी-एक्सल',
    search_btn: 'बस खोजें →',
    footer_left: 'एथर बस • सुरक्षित और वेरिफाइड कोच',
    footer_right: '24/7 लाइव सपोर्ट',
    cam_ext: 'एक्सटीरियर',
    cam_cabin: '360° केबिन व्यू',
    cam_driver: 'ड्राइवर व्यू',
    hint_drag: '360° घुमाने के लिए ड्रैग करें',
    hint_tap: 'दाईं ओर सीट चुनें',
    lower_deck: 'लोअर डेक',
    upper_deck: 'अपर डेक',
    lg_avail: 'उपलब्ध',
    lg_sel: 'चयनित',
    lg_booked: 'बुक हो चुकी',
    boarding_label: 'बोर्डिंग पॉइंट',
    pax_label: 'यात्री का नाम',
    phone_label: 'मोबाइल नंबर (व्हाट्सऐप टिकट)',
    fare_seats: 'चुनी गई सीटें',
    fare_base: 'बेस किराया',
    fare_gst: 'जीएसटी (5%)',
    fare_total: 'कुल देय राशि',
    select_seat_btn: 'आगे बढ़ने के लिए सीट चुनें',
    confirm_btn: 'कन्फर्म करें और ई-टिकट पाएं',
    ticket_confirmed: '● बुकिंग कन्फर्म हो गई',
    book_another: 'दूसरी सीट बुक करें',
    buses_avail: 'बसें उपलब्ध हैं',
    seats_left: 'सीटें बाकी',
    select_seats_cta: 'रियल बस देखें और बुक करें',
    spin_on: '360° ऑटो-स्पिन: चालू',
    spin_off: '360° ऑटो-स्पिन: बंद',
    none: 'कोई नहीं',
    pax_placeholder: 'जैसे: रोहित कुमार'
  }
};

const BUSES = [
  {
    id: 'volvo-9600',
    exterior360: [
      'https://airtap.ai/files/blob_2lYyzno7KeSf8Dpll2sczoPA4PBW/volvo_9600_ext.jpg',
      'https://airtap.ai/files/blob_OaKraQRyWR6U5lvDgz9o7Rw15Xie/volvo_9600_side.jpg',
      'https://airtap.ai/files/blob_W1oOAhVBiTtgtjjOctgUfBl8o5wC/volvo_9600_rear.jpg',
      'https://airtap.ai/files/blob_OaKraQRyWR6U5lvDgz9o7Rw15Xie/volvo_9600_side.jpg'
    ],
    pano360: {
      cabin: 'https://airtap.ai/files/blob_Y2V4aLOu0RnoRImeeZ8vn57eJp0P/pano_360_seater_cabin.jpg',
      driver: 'https://airtap.ai/files/blob_fC5XS16YCxPENHJqRC4MkHtw2eXY/pano_360_driver_cockpit.jpg'
    },
    photos: {
      exterior: 'https://airtap.ai/files/blob_2lYyzno7KeSf8Dpll2sczoPA4PBW/volvo_9600_ext.jpg',
      cabin: 'https://airtap.ai/files/blob_dNncbSFqdu6PZJwxuYX3Q5jmOf7J/cabin_volvo_seater.jpg',
      driver: 'https://airtap.ai/files/blob_7uO897DJEB1PDjCvqDntPoven8p3/driver_cockpit_lux.jpg'
    },
    name: 'Volvo 9600 Multi-Axle AC',
    operator: 'Shyamoli Paribahan • 4.8 ★',
    type: 'Volvo Multi-Axle',
    dep: '21:30',
    arr: '05:45',
    dur: '8h 15m',
    price: 1250,
    color: 0x0f62fe,
    tags: ['AC Sleeper / Seater', 'Live GPS', 'Charging Port', 'Water Bottle'],
    booked: ['L2', 'L5', 'L6', 'L11', 'U3', 'U8']
  },
  {
    id: 'scania-metro',
    exterior360: [
      'https://airtap.ai/files/blob_zPNXDt0R1yBqyJ919ImLWTbkyO7R/scania_metro_ext.jpg',
      'https://airtap.ai/files/blob_t2c4ggAlSYSaCSGN8KbwM5QMkWN6/scania_metro_side.jpg',
      'https://airtap.ai/files/blob_lPJVMoT6yEQ1FP0KCICFjgwciKLc/scania_metro_rear.jpg',
      'https://airtap.ai/files/blob_t2c4ggAlSYSaCSGN8KbwM5QMkWN6/scania_metro_side.jpg'
    ],
    pano360: {
      cabin: 'https://airtap.ai/files/blob_GG9DViAIpz2jknuofSd28UMTtYc6/pano_360_sleeper_cabin.jpg',
      driver: 'https://airtap.ai/files/blob_fC5XS16YCxPENHJqRC4MkHtw2eXY/pano_360_driver_cockpit.jpg'
    },
    photos: {
      exterior: 'https://airtap.ai/files/blob_zPNXDt0R1yBqyJ919ImLWTbkyO7R/scania_metro_ext.jpg',
      cabin: 'https://airtap.ai/files/blob_3IcMotUQhOwiXNWxmL6HMw0VCng2/cabin_scania_sleeper.jpg',
      driver: 'https://airtap.ai/files/blob_7uO897DJEB1PDjCvqDntPoven8p3/driver_cockpit_lux.jpg'
    },
    name: 'Scania Metrolink AC Sleeper',
    operator: 'Royal Cruiser • 4.7 ★',
    type: 'AC Sleeper',
    dep: '22:15',
    arr: '06:20',
    dur: '8h 05m',
    price: 1120,
    color: 0x0d9488,
    tags: ['2+1 Sleeper', 'Blanket & Pillow', 'Reading Light'],
    booked: ['L1', 'L4', 'L9', 'U2', 'U5', 'U10']
  },
  {
    id: 'bharatbenz-glider',
    exterior360: [
      'https://airtap.ai/files/blob_Dtx1npKBCWS6Xgkgz49oVJJGelZd/bharatbenz_glider_ext.jpg',
      'https://airtap.ai/files/blob_z40v2uwFDn8f9pYeGJOo8CXKF8iA/bharatbenz_side.jpg',
      'https://airtap.ai/files/blob_QSZGcSrQggG7Fj539yhG0gJEOHoi/bharatbenz_rear.jpg',
      'https://airtap.ai/files/blob_z40v2uwFDn8f9pYeGJOo8CXKF8iA/bharatbenz_side.jpg'
    ],
    pano360: {
      cabin: 'https://airtap.ai/files/blob_Y2V4aLOu0RnoRImeeZ8vn57eJp0P/pano_360_seater_cabin.jpg',
      driver: 'https://airtap.ai/files/blob_fC5XS16YCxPENHJqRC4MkHtw2eXY/pano_360_driver_cockpit.jpg'
    },
    photos: {
      exterior: 'https://airtap.ai/files/blob_Dtx1npKBCWS6Xgkgz49oVJJGelZd/bharatbenz_glider_ext.jpg',
      cabin: 'https://airtap.ai/files/blob_dNncbSFqdu6PZJwxuYX3Q5jmOf7J/cabin_volvo_seater.jpg',
      driver: 'https://airtap.ai/files/blob_7uO897DJEB1PDjCvqDntPoven8p3/driver_cockpit_lux.jpg'
    },
    name: 'BharatBenz Glider AC Seater',
    operator: 'GreenLine Express • 4.6 ★',
    type: 'AC Seater',
    dep: '07:00',
    arr: '14:30',
    dur: '7h 30m',
    price: 780,
    color: 0xd97706,
    tags: ['Pushback Seats', 'Wi-Fi', 'CCTV'],
    booked: ['L3', 'L7', 'L12', 'U1', 'U6']
  },
  {
    id: 'mercedes-lux',
    exterior360: [
      'https://airtap.ai/files/blob_Mn2dWySc8KFdqntDgUN1U2CYu7vt/mercedes_lux_ext.jpg',
      'https://airtap.ai/files/blob_OjfUTTvoYWJlip0mZWjgGpPjFeOv/mercedes_side.jpg',
      'https://airtap.ai/files/blob_ANmQS1i9qJgZhPMrRvvHtWjs8mBJ/mercedes_rear.jpg',
      'https://airtap.ai/files/blob_OjfUTTvoYWJlip0mZWjgGpPjFeOv/mercedes_side.jpg'
    ],
    pano360: {
      cabin: 'https://airtap.ai/files/blob_GG9DViAIpz2jknuofSd28UMTtYc6/pano_360_sleeper_cabin.jpg',
      driver: 'https://airtap.ai/files/blob_fC5XS16YCxPENHJqRC4MkHtw2eXY/pano_360_driver_cockpit.jpg'
    },
    photos: {
      exterior: 'https://airtap.ai/files/blob_Mn2dWySc8KFdqntDgUN1U2CYu7vt/mercedes_lux_ext.jpg',
      cabin: 'https://airtap.ai/files/blob_Zla8PCnnEtG6vyVoSAPbsHIayaM2/cabin_mercedes_lux.jpg',
      driver: 'https://airtap.ai/files/blob_7uO897DJEB1PDjCvqDntPoven8p3/driver_cockpit_lux.jpg'
    },
    name: 'Mercedes-Benz Luxury Coach',
    operator: 'Aether Premium • 4.9 ★',
    type: 'Volvo Multi-Axle',
    dep: '23:00',
    arr: '06:45',
    dur: '7h 45m',
    price: 1450,
    color: 0x334155,
    tags: ['Ultra Quiet', 'Leg Rest', 'USB-C Fast Charge'],
    booked: ['L2', 'L8', 'U4', 'U7']
  }
];

const BOARDING_BY_CITY = {
  Kolkata: ['Esplanade Bus Stand (21:15)', 'Santragachi Junction (21:45)', 'Kona Expressway (22:00)'],
  Bhadrak: ['Bhadrak Bypass NH-16 (22:30)', 'Charampa Bazar (22:45)'],
  Bhubaneswar: ['Baramunda ISBT (21:00)', 'Vani Vihar Square (21:20)', 'Master Canteen (21:35)'],
  Balasore: ['Balasore Station Chhak (21:40)', 'FM Golai NH-16 (21:55)'],
  Bangalore: ['Majestic Bus Stand (21:00)', 'Madiwala (21:30)', 'Electronic City (21:50)'],
  Hyderabad: ['MGBS Bus Stand (21:15)', 'LB Nagar (21:40)', 'Gachibowli (22:00)'],
  Delhi: ['Kashmere Gate ISBT (21:00)', 'Anand Vihar (21:35)'],
  Mumbai: ['Dadar East (21:00)', 'Sion Circle (21:20)', 'Vashi Plaza (21:45)']
};

const LOWER_SEATS = ['L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','L11','L12'];
const UPPER_SEATS = ['U1','U2','U3','U4','U5','U6','U7','U8','U9','U10','U11','U12'];

let currentLang = 'en';
let activeBus = null;
let activeDeck = 'lower';
let selectedSeats = [];
let autoSpin = true;
let camMode = 'exterior';

// DOM refs
const fromCityEl = document.getElementById('from-city');
const toCityEl = document.getElementById('to-city');
const travelDateEl = document.getElementById('travel-date');
const coachFilterEl = document.getElementById('coach-filter');
const busListEl = document.getElementById('bus-list');
const fleetHeadingEl = document.getElementById('fleet-heading');
const routeSummaryEl = document.getElementById('route-summary');

const modalEl = document.getElementById('seat-modal');
const modalRouteEl = document.getElementById('modal-route');
const modalBusNameEl = document.getElementById('modal-bus-name');
const seatGridEl = document.getElementById('seat-grid');
const boardingEl = document.getElementById('boarding-point');
const paxNameEl = document.getElementById('pax-name');
const paxPhoneEl = document.getElementById('pax-phone');
const selSeatsTextEl = document.getElementById('sel-seats-text');
const baseFareTextEl = document.getElementById('base-fare-text');
const gstTextEl = document.getElementById('gst-text');
const totalFareTextEl = document.getElementById('total-fare-text');
const bookBtn = document.getElementById('book-btn');
const autoSpinBtn = document.getElementById('auto-spin-btn');
const ticketViewEl = document.getElementById('ticket-view');
const modalBodyEl = document.querySelector('.modal-body');

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang] && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });
  paxNameEl.placeholder = t('pax_placeholder');
  autoSpinBtn.textContent = autoSpin ? t('spin_on') : t('spin_off');
  renderBuses();
  updateFareBox();
}

function initDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  travelDateEl.value = d.toISOString().slice(0, 10);
}

function renderBuses() {
  const from = fromCityEl.value;
  const to = toCityEl.value;
  const filter = coachFilterEl.value;
  const filtered = BUSES.filter(b => filter === 'ALL' || b.type === filter);

  fleetHeadingEl.textContent = `${from} → ${to}`;
  routeSummaryEl.textContent = `${filtered.length} ${t('buses_avail')}`;

  busListEl.innerHTML = filtered.map(bus => {
    const avail = 24 - bus.booked.length;
    return `
      <div class="bus-card">
        <div class="bus-card-photo-wrap" onclick="openBusModal('${bus.id}')" style="cursor:pointer;">
          <img class="bus-card-thumb" src="${bus.photos.exterior}" alt="${bus.name}" loading="lazy" />
          <span class="bus-card-badge">${bus.type}</span>
        </div>
        <div>
          <div class="bus-title">${bus.name}</div>
          <div class="bus-operator">${bus.operator}</div>
          <div class="bus-tags">${bus.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
        </div>
        <div class="bus-times">
          <div>
            <div class="time-val">${bus.dep}</div>
            <div class="time-sub">${from}</div>
          </div>
          <div class="duration-line">${bus.dur}</div>
          <div>
            <div class="time-val">${bus.arr}</div>
            <div class="time-sub">${to}</div>
          </div>
        </div>
        <div class="bus-cta">
          <div>
            <div class="bus-price">₹${bus.price}</div>
            <div class="bus-seats-left">${avail} ${t('seats_left')}</div>
          </div>
          <button class="select-bus-btn" onclick="openBusModal('${bus.id}')">${t('select_seats_cta')}</button>
        </div>
      </div>
    `;
  }).join('');
}

window.openBusModal = function(busId) {
  activeBus = BUSES.find(b => b.id === busId) || BUSES[0];
  selectedSeats = [];
  activeDeck = 'lower';
  camMode = 'exterior';
  autoSpin = true;
  autoSpinBtn.textContent = t('spin_on');

  document.querySelectorAll('.deck-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.deck === 'lower');
  });
  document.querySelectorAll('.cam-btn[data-cam]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cam === 'exterior');
  });

  modalRouteEl.textContent = `${fromCityEl.value} → ${toCityEl.value} • ${travelDateEl.value}`;
  modalBusNameEl.textContent = activeBus.name;

  const stops = BOARDING_BY_CITY[fromCityEl.value] || ['Main Bus Stand (21:00)'];
  boardingEl.innerHTML = stops.map(s => `<option value="${s}">${s}</option>`).join('');

  modalBodyEl.style.display = 'grid';
  ticketViewEl.classList.remove('show');

  renderSeatGrid();
  updateFareBox();
  modalEl.classList.add('open');
  initRealBusStage();
};

function renderSeatGrid() {
  if (!activeBus) return;
  const list = activeDeck === 'lower' ? LOWER_SEATS : UPPER_SEATS;
  seatGridEl.innerHTML = list.map(code => {
    const isBooked = activeBus.booked.includes(code);
    const isSel = selectedSeats.includes(code);
    const cls = isBooked ? 'seat-btn booked' : isSel ? 'seat-btn selected' : 'seat-btn';
    return `<button class="${cls}" ${isBooked ? 'disabled' : ''} onclick="toggleSeat('${code}')">${code}</button>`;
  }).join('');
}

window.toggleSeat = function(code) {
  if (!activeBus || activeBus.booked.includes(code)) return;
  const idx = selectedSeats.indexOf(code);
  if (idx >= 0) {
    selectedSeats.splice(idx, 1);
  } else {
    if (selectedSeats.length >= 6) return;
    selectedSeats.push(code);
  }
  renderSeatGrid();
  updateFareBox();
  
};

function updateFareBox() {
  if (!activeBus || selectedSeats.length === 0) {
    selSeatsTextEl.textContent = t('none');
    baseFareTextEl.textContent = '₹0';
    gstTextEl.textContent = '₹0';
    totalFareTextEl.textContent = '₹0';
    bookBtn.disabled = true;
    bookBtn.textContent = t('select_seat_btn');
    return;
  }
  const base = selectedSeats.length * activeBus.price;
  const gst = Math.round(base * 0.05);
  const total = base + gst;
  selSeatsTextEl.textContent = selectedSeats.join(', ');
  baseFareTextEl.textContent = `₹${base}`;
  gstTextEl.textContent = `₹${gst}`;
  totalFareTextEl.textContent = `₹${total}`;
  bookBtn.disabled = false;
  bookBtn.textContent = `${t('confirm_btn')} (₹${total})`;
}

function drawQR(text) {
  const canvas = document.getElementById('qr-canvas');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 140, 140);
  ctx.fillStyle = '#0f172a';
  let seed = 0;
  for (let i = 0; i < text.length; i++) seed = (seed * 31 + text.charCodeAt(i)) % 999983;
  const cell = 7;
  for (let r = 0; r < 18; r++) {
    for (let c = 0; c < 18; c++) {
      const corner = (r < 5 && c < 5) || (r < 5 && c > 12) || (r > 12 && c < 5);
      const border = corner && (r === 0 || r === 4 || r === 13 || r === 17 || c === 0 || c === 4 || c === 13 || c === 17 || (r === 2 && c === 2) || (r === 2 && c === 15) || (r === 15 && c === 2));
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      if (border || (!corner && (seed % 3 === 0))) {
        ctx.fillRect(7 + c * cell, 7 + r * cell, cell - 1, cell - 1);
      }
    }
  }
}

bookBtn.addEventListener('click', () => {
  if (!activeBus || selectedSeats.length === 0) return;
  const pnr = 'AETH-' + Math.random().toString(36).substring(2, 7).toUpperCase();
  const pax = paxNameEl.value.trim() || 'Rohit Kumar';
  const phone = paxPhoneEl.value.trim() || '+91 70748 55686';
  const total = totalFareTextEl.textContent;

  document.getElementById('ticket-pnr').textContent = `PNR: ${pnr}`;
  document.getElementById('ticket-meta').textContent =
    `${activeBus.name} • ${fromCityEl.value} → ${toCityEl.value} • ${travelDateEl.value} • ${boardingEl.value}`;
  document.getElementById('ticket-pax').textContent =
    `${pax} (${phone}) • Seats: ${selectedSeats.join(', ')} • Paid: ${total}`;

  drawQR(`${pnr}|${fromCityEl.value}|${toCityEl.value}|${selectedSeats.join(',')}`);
  modalBodyEl.style.display = 'none';
  ticketViewEl.classList.add('show');
});

document.getElementById('new-booking-btn').addEventListener('click', () => {
  modalEl.classList.remove('open');
});

document.getElementById('close-modal').addEventListener('click', () => {
  modalEl.classList.remove('open');
});

document.getElementById('swap-btn').addEventListener('click', () => {
  const tmp = fromCityEl.value;
  fromCityEl.value = toCityEl.value;
  toCityEl.value = tmp;
  renderBuses();
});

document.getElementById('search-btn').addEventListener('click', () => {
  renderBuses();
  document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
});

[fromCityEl, toCityEl, coachFilterEl].forEach(el => el.addEventListener('change', renderBuses));

document.querySelectorAll('.quick-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    fromCityEl.value = chip.dataset.from;
    toCityEl.value = chip.dataset.to;
    renderBuses();
    document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll('.deck-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    activeDeck = tab.dataset.deck;
    document.querySelectorAll('.deck-tab').forEach(x => x.classList.toggle('active', x === tab));
    renderSeatGrid();
  });
});

// ==================== REAL 3D WEBGL BUS SHOWROOM (V11) ====================
const STAGE_VIEWS = [
  { key: 'exterior', label: '3D Exterior Orbit' },
  { key: 'cabin', label: '3D Inside Cabin' },
  { key: 'driver', label: '3D Driver Cockpit' },
  { key: 'roof', label: '3D Top & Roof View' }
];

const stage360BadgeEl = document.getElementById('stage-360-badge');
const stageBusNameEl = document.getElementById('stage-bus-name');
const stageViewLabelEl = document.getElementById('stage-view-label');
const stageThumbsEl = document.getElementById('stage-thumbs');
const realStageEl = document.getElementById('real-stage');
const canvas3dEl = document.getElementById('bus-3d-canvas');
const glLoadingEl = document.getElementById('gl-loading');
const glLoadingTextEl = document.getElementById('gl-loading-text');
const glProgressFillEl = document.getElementById('gl-progress-fill');

const toggleDoorsBtn = document.getElementById('toggle-doors-btn');
const toggleNightBtn = document.getElementById('toggle-night-btn');
const toggleWheelsBtn = document.getElementById('toggle-wheels-btn');
const swatchesWrap = document.getElementById('livery-swatches');

let threeReady = false;
let renderer, scene, camera, controls, pmremGen, envRT;
let keyLight, fillLight, hemiLight;
let headLightL, headLightR, cabinLight1, cabinLight2;
let floorMesh, floorRingMesh, gridHelper;
let busRoot = null;
let stageAnimId = null;
let clock = new THREE.Clock();

// Interactive 3D state
let doorsOpen = false;
let nightMode = false;
let wheelsSpin = false;
let currentLiveryHex = '#0f62fe';

// Node & material references
const doorRefs = [];
const wheelRefs = { FL: null, FR: null, RL: null, RR: null, steerFL: null, steerFR: null };
const matRefs = {
  paint: [],
  skirt: [],
  accent: [],
  headlights: [],
  taillights: [],
  amber: [],
  dest: []
};

// Smooth camera fly-to state
let camFly = {
  active: false,
  progress: 0,
  startPos: new THREE.Vector3(),
  endPos: new THREE.Vector3(),
  startTarget: new THREE.Vector3(),
  endTarget: new THREE.Vector3()
};

const CAM_PRESETS = {
  exterior: {
    pos: new THREE.Vector3(6.8, 2.55, 7.8),
    target: new THREE.Vector3(0, 1.35, 0.2),
    minDist: 3.6,
    maxDist: 17,
    maxPolar: Math.PI * 0.485
  },
  cabin: {
    pos: new THREE.Vector3(0.0, 1.66, -2.65),
    target: new THREE.Vector3(0.0, 1.46, 3.6),
    minDist: 0.15,
    maxDist: 6.5,
    maxPolar: Math.PI * 0.85
  },
  driver: {
    pos: new THREE.Vector3(-0.70, 1.56, 3.92),
    target: new THREE.Vector3(-0.68, 1.25, 5.55),
    minDist: 0.15,
    maxDist: 4.5,
    maxPolar: Math.PI * 0.85
  },
  roof: {
    pos: new THREE.Vector3(0.25, 9.4, 0.65),
    target: new THREE.Vector3(0, 1.2, 0),
    minDist: 4.5,
    maxDist: 18,
    maxPolar: Math.PI * 0.485
  }
};

function initThreeBusEngine() {
  if (threeReady) return;
  threeReady = true;

  const w = realStageEl.clientWidth || 640;
  const h = realStageEl.clientHeight || 380;

  renderer = new THREE.WebGLRenderer({
    canvas: canvas3dEl,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);
  scene.fog = new THREE.FogExp2(0x0b1220, 0.022);

  pmremGen = new THREE.PMREMGenerator(renderer);
  envRT = pmremGen.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 1.05;

  camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
  camera.position.copy(CAM_PRESETS.exterior.pos);

  controls = new OrbitControls(camera, canvas3dEl);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.target.copy(CAM_PRESETS.exterior.target);
  controls.minDistance = CAM_PRESETS.exterior.minDist;
  controls.maxDistance = CAM_PRESETS.exterior.maxDist;
  controls.maxPolarAngle = CAM_PRESETS.exterior.maxPolar;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.85;

  controls.addEventListener('start', () => {
    camFly.active = false;
  });

  // Studio Lights
  hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.75);
  scene.add(hemiLight);

  keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
  keyLight.position.set(8, 12, 9);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 35;
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  fillLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
  fillLight.position.set(-9, 5, -7);
  scene.add(fillLight);

  // Night Headlights & Cabin Lights (off in day mode)
  headLightL = new THREE.SpotLight(0xfffbeb, 0, 26, Math.PI / 5.5, 0.45, 1.4);
  headLightL.position.set(0.88, 0.78, 5.55);
  headLightL.target.position.set(0.88, 0.0, 14);
  scene.add(headLightL);
  scene.add(headLightL.target);

  headLightR = new THREE.SpotLight(0xfffbeb, 0, 26, Math.PI / 5.5, 0.45, 1.4);
  headLightR.position.set(-0.88, 0.78, 5.55);
  headLightR.target.position.set(-0.88, 0.0, 14);
  scene.add(headLightR);
  scene.add(headLightR.target);

  cabinLight1 = new THREE.PointLight(0xfef3c7, 0, 6.5, 1.5);
  cabinLight1.position.set(0, 2.35, 2.2);
  scene.add(cabinLight1);

  cabinLight2 = new THREE.PointLight(0xfef3c7, 0, 6.5, 1.5);
  cabinLight2.position.set(0, 2.35, -2.0);
  scene.add(cabinLight2);

  // Reflective Showroom Floor & Turntable Ring
  const floorGeo = new THREE.CircleGeometry(18, 64);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.75,
    roughness: 0.24
  });
  floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const ringGeo = new THREE.RingGeometry(6.2, 6.32, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.65
  });
  floorRingMesh = new THREE.Mesh(ringGeo, ringMat);
  floorRingMesh.rotation.x = -Math.PI / 2;
  floorRingMesh.position.y = 0.012;
  scene.add(floorRingMesh);

  gridHelper = new THREE.PolarGridHelper(6.2, 16, 6, 64, 0x1e3a8a, 0x1e293b);
  gridHelper.position.y = 0.008;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.35;
  scene.add(gridHelper);

  // Responsive resize
  const ro = new ResizeObserver(() => {
    if (!renderer || !camera) return;
    const nw = realStageEl.clientWidth || 640;
    const nh = realStageEl.clientHeight || 380;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh, false);
  });
  ro.observe(realStageEl);

  loadBusGLB();
}

function loadBusGLB() {
  const loader = new GLTFLoader();
  loader.load(
    'https://tevy.dev/models/non-step-city-bus/v1/lod0.glb',
    (gltf) => {
      busRoot = gltf.scene;
      busRoot.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            const n = (m.name || '').toLowerCase();
            if (n === 'paint_body' || n === 'roof_paint_body' || n === 'roof_paint') {
              if (!matRefs.paint.includes(m)) matRefs.paint.push(m);
            } else if (n === 'skirt_body' || n === 'skirt') {
              if (!matRefs.skirt.includes(m)) matRefs.skirt.push(m);
            } else if (n === 'accent_body') {
              if (!matRefs.accent.includes(m)) matRefs.accent.push(m);
            } else if (n === 'light_front_body') {
              if (!matRefs.headlights.includes(m)) matRefs.headlights.push(m);
            } else if (n === 'light_rear_body' || n === 'lamp_red_body') {
              if (!matRefs.taillights.includes(m)) matRefs.taillights.push(m);
            } else if (n === 'lamp_amber_body') {
              if (!matRefs.amber.includes(m)) matRefs.amber.push(m);
            } else if (n === 'dest_body' || n === 'dest') {
              if (!matRefs.dest.includes(m)) matRefs.dest.push(m);
            } else if (n === 'glass') {
              m.transparent = true;
              m.opacity = 0.42;
              m.roughness = 0.04;
              m.metalness = 0.1;
            }
          });
        }
      });

      // Collect door nodes
      const doorConfig = [
        { name: 'door_front_a', dz: 0.46 },
        { name: 'door_front_b', dz: -0.46 },
        { name: 'door_mid', dz: -0.58 },
        { name: 'door_rear', dz: -0.52 }
      ];
      doorConfig.forEach((cfg) => {
        const node = busRoot.getObjectByName(cfg.name);
        if (node) {
          doorRefs.push({
            node,
            baseX: node.position.x,
            baseZ: node.position.z,
            dz: cfg.dz
          });
        }
      });

      // Collect wheel nodes
      wheelRefs.FL = busRoot.getObjectByName('wheel_FL');
      wheelRefs.FR = busRoot.getObjectByName('wheel_FR');
      wheelRefs.RL = busRoot.getObjectByName('wheel_RL');
      wheelRefs.RR = busRoot.getObjectByName('wheel_RR');
      wheelRefs.steerFL = busRoot.getObjectByName('steer_FL');
      wheelRefs.steerFR = busRoot.getObjectByName('steer_FR');

      scene.add(busRoot);
      applyBusLivery(currentLiveryHex);
      applyNightVisuals();

      glProgressFillEl.style.width = '100%';
      setTimeout(() => glLoadingEl.classList.add('hidden'), 180);
    },
    (xhr) => {
      if (xhr.total > 0) {
        const pct = Math.min(98, Math.round((xhr.loaded / xhr.total) * 100));
        glProgressFillEl.style.width = `${pct}%`;
        glLoadingTextEl.textContent = `Loading 3D Bus Model... ${pct}%`;
      }
    },
    (err) => {
      console.error('GLB load error:', err);
      glLoadingTextEl.textContent = 'Failed to load 3D model. Check connection.';
    }
  );
}

function applyBusLivery(hexStr) {
  currentLiveryHex = hexStr;
  const baseColor = new THREE.Color(hexStr);
  const skirtColor = baseColor.clone().multiplyScalar(0.32);
  const accentColor = baseColor.clone().offsetHSL(0.06, 0.1, 0.14);

  matRefs.paint.forEach((m) => {
    m.color.copy(baseColor);
    m.metalness = 0.25;
    m.roughness = 0.26;
  });
  matRefs.skirt.forEach((m) => {
    m.color.copy(skirtColor);
  });
  matRefs.accent.forEach((m) => {
    m.color.copy(accentColor);
  });

  if (swatchesWrap) {
    swatchesWrap.querySelectorAll('.swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.color.toLowerCase() === hexStr.toLowerCase());
    });
  }
}

function applyNightVisuals() {
  if (!scene) return;
  if (nightMode) {
    scene.background.setHex(0x030712);
    scene.fog.color.setHex(0x030712);
    scene.environmentIntensity = 0.35;
    hemiLight.intensity = 0.25;
    keyLight.intensity = 0.45;
    fillLight.intensity = 0.45;
    headLightL.intensity = 38;
    headLightR.intensity = 38;
    cabinLight1.intensity = 4.2;
    cabinLight2.intensity = 4.2;
    matRefs.headlights.forEach((m) => {
      m.emissive.setHex(0xfffbeb);
      m.emissiveIntensity = 3.2;
    });
    matRefs.taillights.forEach((m) => {
      m.emissive.setHex(0xff1e1e);
      m.emissiveIntensity = 2.8;
    });
    matRefs.amber.forEach((m) => {
      m.emissive.setHex(0xf59e0b);
      m.emissiveIntensity = 2.2;
    });
    matRefs.dest.forEach((m) => {
      m.emissiveIntensity = 2.6;
    });
  } else {
    scene.background.setHex(0x0b1220);
    scene.fog.color.setHex(0x0b1220);
    scene.environmentIntensity = 1.05;
    hemiLight.intensity = 0.75;
    keyLight.intensity = 2.3;
    fillLight.intensity = 0.9;
    headLightL.intensity = 0;
    headLightR.intensity = 0;
    cabinLight1.intensity = 0;
    cabinLight2.intensity = 0;
    matRefs.headlights.forEach((m) => {
      m.emissive.setHex(0xfffbeb);
      m.emissiveIntensity = 0.4;
    });
    matRefs.taillights.forEach((m) => {
      m.emissive.setHex(0xdc2626);
      m.emissiveIntensity = 0.3;
    });
    matRefs.amber.forEach((m) => {
      m.emissiveIntensity = 0.1;
    });
    matRefs.dest.forEach((m) => {
      m.emissiveIntensity = 1.1;
    });
  }
}

function flyToCamera(mode) {
  if (!camera || !controls) return;
  const preset = CAM_PRESETS[mode] || CAM_PRESETS.exterior;
  camFly.startPos.copy(camera.position);
  camFly.endPos.copy(preset.pos);
  camFly.startTarget.copy(controls.target);
  camFly.endTarget.copy(preset.target);
  camFly.progress = 0;
  camFly.active = true;

  controls.minDistance = preset.minDist;
  controls.maxDistance = preset.maxDist;
  controls.maxPolarAngle = preset.maxPolar;
  controls.autoRotate = autoSpin && (mode === 'exterior' || mode === 'roof');
}

function startStageLoop() {
  if (stageAnimId) cancelAnimationFrame(stageAnimId);
  clock.getDelta();
  function loop() {
    stageAnimId = requestAnimationFrame(loop);
    if (!modalEl.classList.contains('open') || !renderer) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const tNow = clock.elapsedTime;

    // Smooth camera preset fly-to
    if (camFly.active) {
      camFly.progress = Math.min(1, camFly.progress + dt * 2.1);
      const ease = 1 - Math.pow(1 - camFly.progress, 3);
      camera.position.lerpVectors(camFly.startPos, camFly.endPos, ease);
      controls.target.lerpVectors(camFly.startTarget, camFly.endTarget, ease);
      if (camFly.progress >= 1) camFly.active = false;
    }

    // Smooth door animation
    doorRefs.forEach((d) => {
      const targetX = doorsOpen ? d.baseX + 0.16 : d.baseX;
      const targetZ = doorsOpen ? d.baseZ + d.dz : d.baseZ;
      d.node.position.x += (targetX - d.node.position.x) * Math.min(1, dt * 8);
      d.node.position.z += (targetZ - d.node.position.z) * Math.min(1, dt * 8);
    });

    // Wheel drive animation
    if (wheelsSpin) {
      const spin = dt * 5.2;
      if (wheelRefs.FL) wheelRefs.FL.rotation.x += spin;
      if (wheelRefs.RL) wheelRefs.RL.rotation.x += spin;
      if (wheelRefs.FR) wheelRefs.FR.rotation.x -= spin;
      if (wheelRefs.RR) wheelRefs.RR.rotation.x -= spin;
      const steerAng = Math.sin(tNow * 1.4) * 0.14;
      if (wheelRefs.steerFL) wheelRefs.steerFL.rotation.y = steerAng;
      if (wheelRefs.steerFR) wheelRefs.steerFR.rotation.y = steerAng;
      if (gridHelper) gridHelper.rotation.y += dt * 0.45;
    } else {
      if (wheelRefs.steerFL) wheelRefs.steerFL.rotation.y *= 0.92;
      if (wheelRefs.steerFR) wheelRefs.steerFR.rotation.y *= 0.92;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  loop();
}

function stopStageLoop() {
  if (stageAnimId) {
    cancelAnimationFrame(stageAnimId);
    stageAnimId = null;
  }
}

function setStageView(mode) {
  if (!activeBus) return;
  camMode = mode;
  const viewMeta = STAGE_VIEWS.find(v => v.key === mode) || STAGE_VIEWS[0];

  document.querySelectorAll('.cam-btn[data-cam]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cam === mode);
  });
  document.querySelectorAll('.stage-thumb').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cam === mode);
  });

  if (stageBusNameEl) stageBusNameEl.textContent = activeBus.name;
  if (stageViewLabelEl) stageViewLabelEl.textContent = `${viewMeta.label} • ${activeBus.operator.split('•')[0].trim()}`;
  if (stage360BadgeEl) {
    stage360BadgeEl.textContent = mode === 'cabin'
      ? 'INSIDE 3D CABIN • DRAG TO LOOK AROUND'
      : mode === 'driver'
      ? '3D DRIVER COCKPIT • DRAG TO LOOK'
      : 'REAL 3D WEBGL • DRAG TO ORBIT • SCROLL TO ZOOM';
  }

  flyToCamera(mode);
}

function stepStageView(delta) {
  const idx = STAGE_VIEWS.findIndex(v => v.key === camMode);
  const nextIdx = (idx + delta + STAGE_VIEWS.length) % STAGE_VIEWS.length;
  setStageView(STAGE_VIEWS[nextIdx].key);
}

function initRealBusStage() {
  if (!activeBus) return;
  initThreeBusEngine();

  const hex = '#' + (activeBus.color || 0x0f62fe).toString(16).padStart(6, '0');
  if (busRoot) applyBusLivery(hex);
  else currentLiveryHex = hex;

  stageThumbsEl.innerHTML = STAGE_VIEWS.map(v => {
    const thumbPhoto = activeBus.photos[v.key] || activeBus.photos.exterior;
    const shortLabel = v.key === 'exterior' ? '3D Exterior' : v.key === 'cabin' ? '3D Cabin' : v.key === 'driver' ? '3D Cockpit' : '3D Roof';
    return `
      <button class="stage-thumb ${v.key === camMode ? 'active' : ''}" data-cam="${v.key}">
        <img src="${thumbPhoto}" alt="${v.label}" />
        <span>${shortLabel}</span>
      </button>
    `;
  }).join('');

  stageThumbsEl.querySelectorAll('.stage-thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      setStageView(btn.dataset.cam);
    });
  });

  autoSpin = true;
  autoSpinBtn.textContent = t('spin_on');
  setStageView('exterior');
  startStageLoop();
}

// HUD Button Listeners
document.querySelectorAll('.cam-btn[data-cam]').forEach(btn => {
  btn.addEventListener('click', () => {
    setStageView(btn.dataset.cam);
  });
});

autoSpinBtn.addEventListener('click', () => {
  autoSpin = !autoSpin;
  autoSpinBtn.textContent = autoSpin ? t('spin_on') : t('spin_off');
  if (controls) {
    controls.autoRotate = autoSpin && (camMode === 'exterior' || camMode === 'roof');
  }
});

toggleDoorsBtn.addEventListener('click', () => {
  doorsOpen = !doorsOpen;
  toggleDoorsBtn.classList.toggle('active', doorsOpen);
  toggleDoorsBtn.textContent = doorsOpen ? '🚪 Doors: Open' : '🚪 Doors';
});

toggleNightBtn.addEventListener('click', () => {
  nightMode = !nightMode;
  toggleNightBtn.classList.toggle('active', nightMode);
  toggleNightBtn.textContent = nightMode ? '☀️ Day Studio' : '🌙 Night LED';
  applyNightVisuals();
});

toggleWheelsBtn.addEventListener('click', () => {
  wheelsSpin = !wheelsSpin;
  toggleWheelsBtn.classList.toggle('active', wheelsSpin);
  toggleWheelsBtn.textContent = wheelsSpin ? '⚙️ Driving...' : '⚙️ Drive';
});

swatchesWrap.querySelectorAll('.swatch').forEach(btn => {
  btn.addEventListener('click', () => {
    applyBusLivery(btn.dataset.color);
  });
});

document.getElementById('stage-prev').addEventListener('click', () => stepStageView(-1));
document.getElementById('stage-next').addEventListener('click', () => stepStageView(1));

document.getElementById('close-modal').addEventListener('click', stopStageLoop);
document.getElementById('new-booking-btn').addEventListener('click', stopStageLoop);

// Initialize page
initDate();
applyLanguage('en');
renderBuses();
