/*
  Add your stories here. Each article is one object in the array.
  Put the matching photo inside images/work/ and use its path for `image`.
  Available categories: Politics, Cinema, City, Events, People.
  See README.md for examples and photo upload instructions.
*/
const SITE = {
  phone: "+919063648888", // India country code +91 and the provided phone number.
  socials: {
    Instagram: "https://www.instagram.com/vizag_times_?avpt=MTZidDdoOG16dGVneA==",
    YouTube: "https://youtube.com/@vizag_times?si=1TEFzdPtf8vP4UU6",
    Facebook: "https://www.facebook.com/raju.goud.3720"
  }
};

const PHOTOS = Array.from({ length: 120 }, (_, index) => ({
file: `article (${index + 1}).jpeg`,
  category: "All Articles",
}));