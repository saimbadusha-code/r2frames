/* ===========================================================
   R2FRAMES: CONTENT FILE  (the only file you need to edit)
   - This file holds the DEFAULT content, shown if the backend is off.
     Once Supabase is set up, edit everything at yoursite/#admin instead.
   - Or change text between the quotes "like this".
   - To ADD a work: copy one { ... }, paste it in WORKS, change it.
   - To REMOVE a work: delete its { ... }, or set show:false.
   - Photos: put the image in the images/ folder and write its
     file name in  image:"images/yourfile.jpg"
   - Add sample:true to a work to show a "Sample" tag on it.
   - Leave a contact field as "" to hide that button.
   - Keep the commas and quotes. A missing comma breaks the page.
   =========================================================== */
const SITE = {
  name: "R² Frames",
  headline: "Designs people stop for",
  tagline: "Posts, posters and logos for small businesses and people, at a fair price and on time.",

  // Orders switch: true = open, false = paused (shows your message on every page)
  acceptingOrders: true,
  pausedMessage: "Orders are paused for exams. We will be back soon.",
  announcement: "",   // optional banner at the top, e.g. "New: logo packages are open!"

  // CONTACT: fill what you have. Leave "" to hide.
  contact: {
    instagram: "",        // handle only, e.g. "r2frames"
    whatsapp: "",         // country code + number, digits only, e.g. "919XXXXXXXXX"
    email: "",            // e.g. "hello@example.com"
    phone: "",            // e.g. "+919XXXXXXXXX"
    replyTime: "We reply within 24 hours."
  },

  services: [
    { title: "Instagram posts", text: "Posts and stories that stop the scroll." },
    { title: "Posters and flyers", text: "For events, launches and promotions." },
    { title: "Logos", text: "Simple, clear marks for your brand." }
  ],

  // price: "" shows "Ask for price". highlight:true makes the card stand out.
  packages: [
    { name: "Basic", tagline: "One design, done well.", price: "₹299", features: ["1 design (post, poster or banner)", "1 round of changes", "PNG and JPG files"] },
    { name: "Standard", tagline: "A small set that matches.", price: "₹699", highlight: true, features: ["Up to 3 designs in one style", "2 rounds of changes", "PNG, JPG and a print-ready PDF"] },
    { name: "Premium", tagline: "A look you can reuse.", price: "₹1,199", features: ["Up to 6 designs or a logo", "3 rounds of changes", "Colour and font guide", "Moved to the front of the queue"] }
  ],
  packagesNote: "Every package includes the number of changes listed. Extra changes cost a little more, and we tell you the price before we do them. The price and delivery date are confirmed before we start.",

  process: [
    { title: "Tell us your idea", text: "Send your text, colours and examples." },
    { title: "Confirm and pay 50%", text: "We agree the price and delivery date." },
    { title: "Review the design", text: "Changes are included as listed in your package." },
    { title: "Get your file", text: "Pay the balance and receive the final design." }
  ],

  faq: [
    { q: "How long does a design take?", a: "We tell you the delivery date when we confirm your order." },
    { q: "How do I pay?", a: "50% in advance by UPI, and the rest before we send the final file." },
    { q: "Can I ask for changes?", a: "Yes. Basic has 1 round, Standard 2 and Premium 3. Extra changes cost a little more, and we tell you the price first." }
  ],

  // REAL reviews only. Leave empty until a customer gives you one.
  // Example: { name: "Customer name", text: "What they said." }
  reviews: [],

  // WORKS: show:false hides a work without deleting it.
  // featured:true puts it in the fan on the home page (best: 5 to 7).
  works: [
    { title: "Book Topia #6", category: "Poster", client: "Library Wing", year: "2026", image: "images/topia.jpg", featured: true, show: true, details: "Poster for a birthday book series, with the book as the hero." },
    { title: "Book Fight", category: "Social post", client: "Library Wing", year: "2026", image: "images/fight.jpg", featured: true, show: true, details: "Announcement for a two-day book contest, with dates and a score." },
    { title: "Anti Drug Day", category: "Poster", client: "", year: "2026", image: "images/drug2.jpg", featured: true, show: true, details: "3D lettering poster for Anti Drug Day, 26 June 2026." },
    { title: "Live Podcast", category: "Poster", client: "Library Wing", year: "2026", image: "images/pod.jpg", featured: true, show: true, details: "Live podcast poster on whether the next generation reads books or talks with AI." },
    { title: "Real Zombies in the World", category: "Poster", client: "", year: "2026", image: "images/zombie.jpg", featured: true, show: true, details: "Poster for a documentary screening on the effects of drugs." },
    { title: "Malayalam Quiz", category: "Poster", client: "Library Wing", year: "2026", image: "images/quiz.jpg", featured: true, show: true, details: "Malayalam quiz competition poster in a stamp-border style." },
    { title: "National Reading Day", category: "Poster", client: "Library Wing", year: "2026", image: "images/read.jpg", featured: true, show: true, details: "Programme poster with guest talk, library league and word fight." },
    { title: "Anti Drug Day Programme", category: "Poster", client: "", year: "2026", image: "images/drug.jpg", featured: false, show: true, details: "Programme list: kick against drug, documentary screening, hand printing and pledge." },
    { title: "Weekly Drops", category: "Social post", client: "Library Wing", year: "2026", image: "images/week.jpg", featured: false, show: true, details: "Weekly book feature post." }
  ]
};
