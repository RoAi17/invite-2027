/* =====================================================================
   FILL YOUR PRIVATE DETAILS HERE (open this file in Notepad and type).
   Keep index.html and details.js in the same folder.
   Leave a Hindi field empty ("") to reuse the English spelling.
   ===================================================================== */
window.DETAILS = {

  groom: {
    name:   { en: "Rahul",  hi: "राहुल" },
    surname:{ en: "Yadav", hi: "यादव" },
    father: { en: "Ramnihor Yadav", hi: "रामनिहोर यादव" },
    mother: { en: "Chinta Devi", hi: "चिंता देवी" }
  },

  bride: {
    name:   { en: "Kanishka", hi: "कनिष्का" },
    surname:{ en: "Yadav", hi: "यादव" },
    father: { en: "Soon",  hi: "----" },
    mother: { en: "Soon", hi: "----" }
  },
  /* ---------- CELEBRATIONS (dates are fixed, add times / places when known) ----------
     date: YYYY-MM-DD   time / place: leave "" until decided (shows "to be announced")
     img: path of the animated picture later, e.g. "images/haldi.webp" (leave "" for now)  */
  events: [
    { date: "2027-02-15", icon: "kalash", img: "images/ev-griha.jpg",
      name: { en: "Griha Pravesh & Ramayan Path", hi: "गृह प्रवेश एवं रामायण पाठ" },
      note: { en: "Housewarming Ceremony, Ramayan Path & Puja", hi: "गृह प्रवेश, रामायण पाठ एवं पूजा" },
      time: { en: "", hi: "" }, place: { en: "", hi: "" } },
    { date: "2027-02-18", icon: "haldi", img: "images/ev-haldi.jpg",
      name: { en: "Haldi", hi: "हल्दी" },
      note: { en: "A morning of turmeric, music & laughter", hi: "हल्दी, संगीत और हँसी-ख़ुशी का उत्सव" },
      time: { en: "", hi: "" }, place: { en: "", hi: "" } },
    { date: "2027-02-20", icon: "mandap", img: "images/ev-wedding.jpg", main: true,
      name: { en: "The Wedding", hi: "शुभ विवाह" },
      note: { en: "Our families unite in holy matrimony", hi: "दो परिवारों का पावन मिलन" },
      time: { en: "", hi: "" }, place: { en: "", hi: "" } },
    { date: "2027-02-24", icon: "diya", img: "",
      name: { en: "Bahu Bhoj", hi: "बहू भोज" },
      note: { en: "Welcoming the new bride with joy", hi: "नई बहू के स्वागत का उत्सव" },
      time: { en: "", hi: "" }, place: { en: "", hi: "" } }
  ],

  /* ---------- VENUE (leave "" until known; map = Google Maps link) ---------- */
  venue: {
    name:    { en: "", hi: "" },
    address: { en: "", hi: "" },
    map: ""
  },

  /* WhatsApp number for RSVP with country code, digits only, e.g. "919876543210" ("" hides the button) */
  whatsapp: ""


};
