/*
 * Local editorial preview. Each entry pairs one supplied poster with an editable
 * headline and starter story. Confirm names, dates, figures and claims against
 * the original Telugu artwork before publishing.
 */
const SITE = {
  name: "Vizag Times TV",
  tagline: "Stories that bring our city closer.",
  location: "Visakhapatnam, Andhra Pradesh",
  phone: "+919063648888",
  socials: {
    Instagram: "https://www.instagram.com/vizag_times_/?avpt=MTZidDdoOG16dGVneA==",
    YouTube: "https://youtube.com/@vizag_times?si=1TEFzdPtf8vP4UU6",
    Facebook: "https://www.facebook.com/raju.goud.3720"
  }
};

const editorial = [
  ["Meet the voice behind Vizag Times TV", "People"],
  ["Narendra Modi in focus", "Politics"],
  ["Leadership and public life in the city", "Politics"],
  ["A closer look at a local public gathering", "Community"],
  ["A city-facing message from Vizag Times TV", "City"],
  ["Public service and local leadership", "Politics"],
  ["A community event brings people together", "Community"],
  ["A local leader steps into the spotlight", "Politics"],
  ["Civic voices share their priorities", "City"],
  ["A public meeting draws attention", "Community"],
  ["People and issues shaping Vizag", "City"],
  ["A local update for residents", "City"],
  ["Leadership, service and public life", "Politics"],
  ["Vamsikrishna Srinivas named to Jana Sena poll panel", "Politics"],
  ["A gathering focused on public concerns", "Community"],
  ["Local leadership in the news", "Politics"],
  ["Community voices come together", "Community"],
  ["A public figure in focus", "People"],
  ["An update from the city", "City"],
  ["Election season brings alliances into focus", "Politics"],
  ["Local election coverage: a candidate in focus", "Politics"],
  ["A party message ahead of the polls", "Politics"],
  ["Geetha community leaders announce support for alliance candidates", "Politics"],
  ["Nara Lokesh takes the campaign message to the public", "Politics"],
  ["A political message from Nara Lokesh", "Politics"],
  ["Culture and community at a public event", "Culture"],
  ["A local celebration brings people together", "Culture"],
  ["A coastal city, seen through Vizag Times TV", "City"],
  ["Poster reports academic awards for 25 defence employees’ children", "Education"],
  ["A community gathering in the city", "Community"],
  ["Navy Day poster spotlights India’s maritime service", "Navy"],
  ["Navy Day: operational strength and maritime service", "Navy"],
  ["Nara Lokesh wears a handloom jacket at Vizag summit", "Culture"],
  ["A local story from the public square", "City"],
  ["Jyothi Yarraji’s landmark achievements", "People"],
  ["Celebrating achievement and perseverance", "People"],
  ["Jyothi Yarraji: hurdles, honours and a Vizag connection", "People"],
  ["A public address brings local concerns forward", "Community"],
  ["A handloom message puts local craft in focus", "Culture"],
  ["Police and road safety: emergency numbers to know", "City"],
  ["A local leader meets the community", "Politics"],
  ["Public life and civic participation", "Community"],
  ["A city update from the field", "City"],
  ["Faith and tradition in the city", "Culture"],
  ["A temple celebration brings devotees together", "Culture"],
  ["A cultural moment captured in Vizag", "Culture"],
  ["Community life across Visakhapatnam", "Community"],
  ["A police outreach message for residents", "City"],
  ["A public institution and its people", "Community"],
  ["An education and community update", "Education"],
  ["A civic gathering recognises local contributions", "Community"],
  ["Community service and recognition", "Community"],
  ["A local event celebrates its participants", "Community"],
  ["Public representation and a community milestone", "Politics"],
  ["A city portrait from Vizag Times TV", "City"],
  ["Visakhapatnam: a city by the sea", "City"],
  ["P. Sivaprasad Reddy in focus", "People"],
  ["A public figure and a local story", "People"],
  ["Pawan Kalyan in the political conversation", "Politics"],
  ["A public address on local priorities", "Politics"],
  ["Community voices at a public event", "Community"],
  ["A civic message for residents", "City"],
  ["A city story through its people", "Community"],
  ["A leader meets the public", "Politics"],
  ["Local leadership in the spotlight", "Politics"],
  ["A community portrait from the city", "Community"],
  ["A public figure shares a message", "People"],
  ["A local update for Visakhapatnam", "City"],
  ["A community event in pictures", "Community"],
  ["Culture and tradition on display", "Culture"],
  ["A celebration brings the neighbourhood together", "Culture"],
  ["India's maritime service in focus", "Navy"],
  ["A civic reminder about road conditions", "City"],
  ["A local report makes the rounds", "City"],
  ["Festival traditions bring people together", "Culture"],
  ["A leader's message to the public", "Politics"],
  ["A community programme in focus", "Community"],
  ["A finance campaign featured in the city", "City"],
  ["A public representative in the news", "Politics"],
  ["A local business and city life", "City"],
  ["Learning and leadership at a public programme", "Education"],
  ["A green corner of the city", "Environment"],
  ["A civic update for local residents", "City"],
  ["Faith, celebration and community", "Culture"],
  ["A public gathering brings residents together", "Community"],
  ["Tradition and devotion in Visakhapatnam", "Culture"],
  ["A city celebration marks a milestone", "Culture"],
  ["Planting for a greener neighbourhood", "Environment"],
  ["A local leader in focus", "Politics"],
  ["Narendra Modi and a national message", "Politics"],
  ["A temple festival draws the community", "Culture"],
  ["A tribute to Dr B. R. Ambedkar", "Community"],
  ["An academic gathering celebrates learning", "Education"],
  ["A public address on civic matters", "City"],
  ["Police update: a public safety reminder", "City"],
  ["A young voice in the spotlight", "People"],
  ["A festival moment from the city", "Culture"],
  ["Public life and local leadership", "Politics"],
  ["A cinema release makes headlines", "Culture"],
  ["A celebration rooted in tradition", "Culture"],
  ["A city event brings neighbours together", "Community"],
  ["A local representative in focus", "Politics"],
  ["A civic gathering and its key voices", "Community"],
  ["A public leader shares the day's message", "Politics"],
  ["City administration and public service", "City"],
  ["A local public meeting in focus", "Community"],
  ["A community celebration in the city", "Culture"],
  ["A public message from a local leader", "Politics"],
  ["A civic update from Visakhapatnam", "City"],
  ["A policy discussion and public leadership", "Politics"],
  ["Local leadership in public view", "Politics"],
  ["A cultural celebration brings the community together", "Culture"],
  ["A meeting between Nara Lokesh and Narendra Modi", "Politics"],
  ["A Vizag Times TV message for readers", "City"],
  ["Festival traditions in the neighbourhood", "Culture"],
  ["Community life and local leadership", "Community"],
  ["A temple celebration in pictures", "Culture"],
  ["A festive moment shared by the community", "Culture"],
  ["A cultural gathering in Visakhapatnam", "Culture"],
  ["Public safety and traffic management", "City"]
];

const ARTICLES = editorial.map(([title, category], index) => {
  const number = index + 1;
  const file = `article (${number}).jpeg`;
  const summary = `Poster update: ${title.toLowerCase()}.`;
  const verified = {
    14: {
      summary: "Jana Sena included Vamsikrishna Srinivas on its Srikakulam poll coordination panel, according to contemporary reporting.",
      body: ["Vizag Times TV’s 21 November poster praises MLA Vamsikrishna Srinivas and says he was assigned a role in the Srikakulam Corporation campaign. A 19 November report independently confirms his appointment to Jana Sena’s Srikakulam poll coordination committee; the broader praise and predictions are the poster’s claims."],
      sources: [{ label: "Deccan Chronicle · Jana Sena poll panels", url: "https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/jana-sena-appoints-poll-panels-for-kakinada-srikakulam-corporations-2006015" }]
    },
    20: {
      summary: "A Visakha Times issue reports Raju Goud Yata’s endorsement of alliance candidates.",
      body: ["The 30 October Visakha Times page attributes support for alliance candidates across GVMC’s 120 wards to Raju Goud Yata, president of the Visakha Geetha community group. This is a political endorsement reported by the poster, not evidence that every community member supported the alliance. The alliance later won 98 of 120 wards."],
      sources: [{ label: "The New Indian Express · GVMC results", url: "https://www.newindianexpress.com/states/andhra-pradesh/2026/Nov/04/ulb-polls-nda-registers-landslide-victory-in-north-andhra" }]
    },
    23: {
      summary: "Raju Goud Yata is quoted endorsing alliance candidates; the claim is attributed to him.",
      body: ["This 30 October poster attributes an endorsement of alliance candidates in all 120 GVMC wards to Raju Goud Yata. It also names Mukka Sravani as the alliance’s mayoral candidate. In the election held on 1 November, the alliance won 98 wards and Sravani won the mayoral contest."],
      sources: [{ label: "The New Indian Express · GVMC results", url: "https://www.newindianexpress.com/states/andhra-pradesh/2026/Nov/04/ulb-polls-nda-registers-landslide-victory-in-north-andhra" }]
    },
    29: {
      summary: "The poster says 25 children of defence employees received academic excellence awards.",
      body: ["A Vizag Times TV poster reports that 25 students, described as children of defence employees, received academic excellence awards. The artwork does not clearly establish the organiser, venue, date or award criteria, so those details need confirmation before publication."]
    },
    31: {
      summary: "The Indian Navy held its 2026 operational demonstration in Visakhapatnam on Navy Day.",
      body: ["The poster marks Navy Day and features an Indian Navy warship. The Navy’s own account confirms that its 2026 operational demonstration took place in Visakhapatnam, showcasing ships, submarines, aircraft and other forces. The poster alone does not establish the ship’s specific role in that event."],
      sources: [{ label: "Indian Navy · Navy Day 2026 in Visakhapatnam", url: "https://indiannavy.gov.in/content/navy-day-2026-op-demo-visakhapatnam" }]
    },
    32: {
      summary: "A poster reviews the Indian Navy’s maritime role and Navy Day observance.",
      body: ["This poster presents a general feature on the Indian Navy’s maritime role. Navy Day is observed on 4 December; the Navy confirmed its 2026 operational demonstration in Visakhapatnam. Specific historical claims or figures in the artwork should be checked against the original poster before publication."],
      sources: [{ label: "Indian Navy · Navy Day 2026 in Visakhapatnam", url: "https://indiannavy.gov.in/content/navy-day-2026-op-demo-visakhapatnam" }]
    },
    33: {
      summary: "Nara Lokesh wore a handloom jacket at the CII Partnership Summit in Visakhapatnam.",
      body: ["Nara Lokesh used his jacket at the November 2025 CII Partnership Summit in Visakhapatnam to draw attention to handloom clothing. Contemporary reporting says he invited people online to identify the jacket and highlighted the local weaver behind it."],
      sources: [{ label: "The Times of India · Lokesh promotes handlooms", url: "https://timesofindia.indiatimes.com/city/vijayawada/lokesh-promotes-handlooms-at-cii-investors-meet/articleshow/125368762.cms" }]
    },
    35: {
      summary: "Visakhapatnam hurdler Jyothi Yarraji is recognised for her achievements.",
      body: ["The poster celebrates athlete Jyothi Yarraji. World Athletics lists her as an Indian 100-metre hurdler and Asian champion; India’s Arjuna Award records confirm she received the 2024 award. Any additional medal counts or rankings on the poster should be checked against the dated competition record."],
      sources: [{ label: "World Athletics · Jyothi Yarraji profile", url: "https://worldathletics.org/athletes/india/yarraji-jyothi-14734731" }, { label: "Athletics Federation of India · Arjuna awardees", url: "https://indianathletics.in/arjuna-awardees/" }]
    },
    37: {
      summary: "A profile poster celebrates hurdler Jyothi Yarraji and her award-winning career.",
      body: ["Jyothi Yarraji is an Indian 100-metre hurdler and a 2024 Arjuna Award recipient. The supplied poster highlights her achievements; individual results and records should be tied to a specific event and date."],
      sources: [{ label: "World Athletics · Jyothi Yarraji profile", url: "https://worldathletics.org/athletes/india/yarraji-jyothi-14734731" }, { label: "Athletics Federation of India · Arjuna awardees", url: "https://indianathletics.in/arjuna-awardees/" }]
    }
  }[number];
  const body = verified?.body || [`The supplied poster presents ${title.toLowerCase()}. Names, figures and event details are stated only as shown in the artwork; confirm them with the organiser or an independent source before treating them as established facts.`];
  return { id: number, title, category, summary: verified?.summary || summary, image: `images/work/${file}`, alt: `${title} — original Vizag Times poster`, body, sources: verified?.sources || [] };
});
