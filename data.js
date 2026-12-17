/* ╔══════════════════════════════════════════════════════════════════╗
   ║  PROJECT DATA: this is the only file you need to edit            ║
   ╚══════════════════════════════════════════════════════════════════╝

   HOW TO ENTER A REAL RESULT
     Change the number, then change the word Expected to Measured:
         temp: [19.8, Expected]   →   temp: [20.1, Measured]
     If you have no value, write null:   temp: [null, Expected]
     Weight loss is NOT written here. It is calculated from the masses.

   PHOTOS AND VIDEOS
     Put the files in the "media" folder using the names written below
     and they appear by themselves. For YouTube or Google Drive, replace
     the video name with the link:   video: "https://youtu.be/XXXXXXXXXXX"

   strip: the real colour of the indicator strip, for example "#8A3F95".
     Leave it "" and the colour is chosen from the pH.

   notes: write inside the quotes, in English (en) and Arabic (ar).     */

const Expected = "expected";
const Measured = "measured";

const DATA = {
  logoSchool:     "images/logo_school.png",
  logoMinistry:   "images/logo_ministry.png",
  prototypePhoto: "images/prototype.jpg",
  prototypeSmall: "images/prototype_small.jpg",   // the same photo, smaller, for the Home page
  shelfLifeLimit: 5,   // % weight loss = end of shelf life
  error: { loss: 0.1, temp: 0.5, rh: 2, mass: 0.01, hue: 1, ph: 0.2 },

  days: [
    { // ───────────── DAY 0 ─────────────
      hour: 0,
      proto:   { temp: [22.0, Expected], rh: [55, Expected], mass: [450.00, Expected], hue: [118.0, Expected], ph: [7.0, Expected], strip: "" },
      control: { temp: [22.0, Expected], rh: [55, Expected], mass: [452.00, Expected], hue: [118.0, Expected], ph: [7.0, Expected], strip: "" },
      video:  "media/day0.mp4",
      photos: ["media/day0_1.jpg", "media/day0_2.jpg", "media/day0_3.jpg", "media/day0_4.jpg"],
      notes:  { en: "", ar: "" }
    },
    { // ───────────── DAY 1 ─────────────
      hour: 24,
      proto:   { temp: [19.8, Expected], rh: [84, Expected], mass: [447.30, Expected], hue: [117.4, Expected], ph: [7.0, Expected], strip: "" },
      control: { temp: [21.9, Expected], rh: [66, Expected], mass: [447.03, Expected], hue: [116.2, Expected], ph: [6.8, Expected], strip: "" },
      video:  "media/day1.mp4",
      photos: ["media/day1_1.jpg", "media/day1_2.jpg", "media/day1_3.jpg", "media/day1_4.jpg"],
      notes:  { en: "", ar: "" }
    },
    { // ───────────── DAY 2 ─────────────
      hour: 48,
      proto:   { temp: [19.6, Expected], rh: [87, Expected], mass: [444.60, Expected], hue: [116.8, Expected], ph: [6.9, Expected], strip: "" },
      control: { temp: [22.1, Expected], rh: [68, Expected], mass: [441.60, Expected], hue: [114.4, Expected], ph: [6.6, Expected], strip: "" },
      video:  "media/day2.mp4",
      photos: ["media/day2_1.jpg", "media/day2_2.jpg", "media/day2_3.jpg", "media/day2_4.jpg"],
      notes:  { en: "", ar: "" }
    },
    { // ───────────── DAY 3 ─────────────
      hour: 72,
      proto:   { temp: [19.9, Expected], rh: [88, Expected], mass: [441.45, Expected], hue: [116.2, Expected], ph: [6.8, Expected], strip: "" },
      control: { temp: [22.0, Expected], rh: [67, Expected], mass: [436.18, Expected], hue: [112.6, Expected], ph: [6.3, Expected], strip: "" },
      video:  "media/day3.mp4",
      photos: ["media/day3_1.jpg", "media/day3_2.jpg", "media/day3_3.jpg", "media/day3_4.jpg"],
      notes:  { en: "", ar: "" }
    },
    { // ───────────── DAY 4 ─────────────
      hour: 96,
      proto:   { temp: [19.7, Expected], rh: [87, Expected], mass: [438.75, Expected], hue: [115.6, Expected], ph: [6.7, Expected], strip: "" },
      control: { temp: [21.8, Expected], rh: [68, Expected], mass: [430.76, Expected], hue: [110.8, Expected], ph: [6.0, Expected], strip: "" },
      video:  "media/day4.mp4",
      photos: ["media/day4_1.jpg", "media/day4_2.jpg", "media/day4_3.jpg", "media/day4_4.jpg"],
      notes:  { en: "", ar: "" }
    },
    { // ───────────── DAY 5 ─────────────
      hour: 120,
      proto:   { temp: [19.8, Expected], rh: [88, Expected], mass: [436.05, Expected], hue: [115.0, Expected], ph: [6.6, Expected], strip: "" },
      control: { temp: [22.0, Expected], rh: [67, Expected], mass: [425.33, Expected], hue: [109.0, Expected], ph: [5.8, Expected], strip: "" },
      video:  "media/day5.mp4",
      photos: ["media/day5_1.jpg", "media/day5_2.jpg", "media/day5_3.jpg", "media/day5_4.jpg"],
      notes:  { en: "", ar: "" }
    }
  ]
};
