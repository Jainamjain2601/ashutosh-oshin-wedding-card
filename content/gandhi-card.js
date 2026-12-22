// ✏️ Real client card content — गांधी परिवार (Gandhi family) wedding
// Pratapgarh (Raj.), 8–10 March 2027.
// Source: client-provided card text. Devanagari is kept VERBATIM — do not paraphrase sacred text.
//
// ⚠️ NOT PRESENT in the supplied text (ask the client before building the hero):
//    - groom's name (वर)
//    - bride's name (वधू)
//    - relationship of Shri Mukeshji Gandhi to the couple (father of groom/bride?)

export const card = {
  lang: "hi",

  // --- Couple (MISSING — fill from client) ---
  groom: "",   // वर का नाम
  bride: "",   // वधू का नाम
  photos: { main: "", gallery: [] }, // Add real couple photos here when supplied.

  // --- Invocation (श्री गणेश वंदना) ---
  invocation: "॥ श्री गणेशाय नमः ॥",
  shloka:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः ।\n" +
    "निर्विघ्नं कुरुमे देव सर्व कार्येषु सर्वदा ॥",

  // --- Welcome couplet (स्वागत पंक्तियाँ) ---
  welcome: [
    "बज रहे है ढोल नगारे",
    "गूंज उठी शहनाई",
    "गांधी परिवार ने अपनी पलकें",
    "आपके स्वागत में बिछाई",
  ],

  family: "गांधी परिवार",

  // --- Main wedding moment: पाणिग्रहण संस्कार — used for the countdown ---
  weddingDate: "2027-03-10T10:30:00+05:30",
  dateLabel: "दि. 10 मार्च 2027, बुधवार",
  celebration: "सुहानी शाम से ढलती रात तक", // headline evening celebration

  // --- Programme (कार्यक्रम) ---
  events: [
    { name: "गणपति स्थापना",    day: "सोमवार",  date: "8 मार्च 2027",  time: "दोपहर 3.30 बजे" },
    { name: "हल्दी",            day: "मंगलवार", date: "9 मार्च 2027",  time: "प्रातः 9.30 बजे" },
    { name: "बड़ा गणेश",         day: "मंगलवार", date: "9 मार्च 2027",  time: "दोपहर 1 बजे" },
    { name: "मण्डप व मायरा",      day: "मंगलवार", date: "9 मार्च 2027",  time: "दोपहर 3 बजे" },
    { name: "महिला संगीत",        day: "मंगलवार", date: "9 मार्च 2027",  time: "रात्री 8 बजे" },
    { name: "पाणिग्रहण संस्कार",   day: "बुधवार",  date: "10 मार्च 2027", time: "प्रातः 10.30 बजे" },
  ],

  // --- Venue (विवाह स्थल) ---
  venue: {
    name: "खुशी पैलेस",
    address: "नाकोड़ा नगर, प्रतापगढ़ (राज.)",
    mapQuery: "Khushi Palace, Pratapgarh, Rajasthan",
  },

  // --- Baraat (बारात) ---
  baraat: {
    text:
      "श्रीमान् ब्याईजी सा. श्री मुकेशजी गांधी, नि. सागवाड़ा (राज.) वालों के यहां " +
      "दि. 10 मार्च 2027 को प्रातः 10 बजे खुशी पैलेस, प्रतापगढ़ जावेगी ।",
    host: "श्री मुकेशजी गांधी",
    from: "सागवाड़ा (राज.)",
    date: "10 मार्च 2027",
    time: "प्रातः 10 बजे",
    to: "खुशी पैलेस, प्रतापगढ़",
  },
};
