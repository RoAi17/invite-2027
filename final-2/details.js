/* =====================================================================
   YOUR DETAILS. Open this file in Notepad, change the words between the
   quotes and save. You do not need to touch any other file.
   en = English, hi = Hindi. An empty "" shows "to be announced".
   ===================================================================== */
window.DETAILS = {

  brideFirst: false,               // true = bride's name is written first
  weddingDate: "2027-02-20",       // YYYY-MM-DD (cover, card and countdown)

  groom: {
    name:    { en: "Rahul", hi: "राहुल" },
    surname: { en: "Yadav", hi: "यादव" },
    father:  { en: "Mr. Ramnihor Yadav", hi: "श्री रामनिहोर यादव" },
    mother:  { en: "Mrs. Chinta Devi", hi: "श्रीमती चिंता देवी" }
  },

  bride: {
    name:    { en: "Kanishka", hi: "कनिष्का" },
    surname: { en: "Yadav", hi: "यादव" },
    father:  { en: "Mr. Rakesh Yadav", hi: "श्री राकेश यादव" },
    mother:  { en: "Mrs. Indu Yadav", hi: "श्रीमती इंदु यादव" }
  },

  /* who invites: shown on the card and at the end */
  family: { en: "Ramnihor Yadav & Entire Family", hi: "रामनिहोर यादव एवं समस्त परिवार" },

  story: {
    en: "Two hearts, two families and one beautiful beginning. With love in our hearts and the blessings of our elders, we step into a new journey together.",
    hi: "दो हृदय, दो परिवार और एक सुंदर शुरुआत। मन में प्रेम और बड़ों के आशीर्वाद के साथ हम एक नई यात्रा आरंभ कर रहे हैं।"
  },

  /* time: e.g. "18:00" (24-hour clock). place: any text. */
  events: [
    { date: "2027-02-15", icon: "kalash", time: "",
      name:  { en: "Griha Pravesh", hi: "गृह प्रवेश" },
      also:  { date: "2027-02-16", name: { en: "Akhand Ramayan", hi: "अखंड रामायण" } },   // second day, same card
      place: { en: "", hi: "" } },
    { date: "2027-02-18", icon: "haldi", time: "",
      name:  { en: "Haldi", hi: "हल्दी" },
      place: { en: "", hi: "" } },
    { date: "2027-02-20", icon: "rings", time: "", main: true,
      name:  { en: "The Wedding", hi: "शुभ विवाह" },
      place: { en: "", hi: "" } },
    { date: "2027-02-24", icon: "diya", time: "",
      name:  { en: "Bahu Bhoj", hi: "बहू भोज" },
      place: { en: "", hi: "" } }
  ],

  venue: {
    name:    { en: "Dwarika Palace", hi: "द्वारिका पैलेस" },
    address: { en: "Saidpur, Ghazipur, Uttar Pradesh 233304", hi: "सैदपुर, गाज़ीपुर, उत्तर प्रदेश 233304" },
    map: "https://www.google.com/maps/search/?api=1&query=Dwarika+Palace%2C+Saidpur%2C+Ghazipur%2C+Uttar+Pradesh"
  },

  whatsapp: ""                     // with country code, digits only: "919876543210"
};
