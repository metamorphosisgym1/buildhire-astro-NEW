// Real Google review screenshots, captured from Build Hire's Google listing on 10 Nov 2026.
// Files are numbered in Google's order. The list below is display order.
export const googleReviews = [
  { file: 3, name: 'Enhanced Plumbing Solutions', w: 720, h: 561 },
  { file: 12, name: 'Seth Ji', w: 720, h: 475 },
  { file: 6, name: 'lorans aiso', w: 720, h: 447 },
  { file: 10, name: 'Vanessa Bonett', w: 720, h: 475 },
  { file: 5, name: 'Dean Krkovski', w: 720, h: 476 },
  { file: 9, name: 'Corinne Coleman', w: 720, h: 476 },
  { file: 11, name: 'Ehab Saadeddine', w: 720, h: 601 },
  { file: 13, name: 'Kaveh Rad', w: 720, h: 447 },
  { file: 1, name: 'Manuele Monastirakis', w: 720, h: 629 },
  { file: 4, name: 'ashraf kamal (Ash)', w: 720, h: 686 },
  { file: 7, name: 'Said Jawadi', w: 720, h: 505 },
  { file: 2, name: 'Rosa scioscia', w: 720, h: 815 },
  { file: 8, name: 'Zander Elmowy', w: 720, h: 560 },
];

// Newer Google reviews with no screenshot yet, shown as text cards at the top of the review wall.
// Text copied exactly from the Google listing (Local Falcon API read, 30 Nov 2026).
export const googleTextReviews = [
  { name: 'France Millo', date: '23 Nov 2026', text: 'Excellent service. Simple process, transparent and good pricing, clean and perfect machine, no hassles. Would hire again no question.' },
];

// One review per machine page, as text. Words exactly as on Google, spelling included.
// Enhanced Plumbing Solutions: from its screenshot (review-03.webp, 10 Nov 2026, "4 months ago"), so only the year is sure.
export const machinePageReviews = {
  '1.7T': { name: 'Enhanced Plumbing Solutions', date: '2026', text: 'Required an excavator late notice William had his 1.7 delivered too site the next day, great service prompt and professional.\n\nDefinitely recommended for future equipment hire\n\nThanks again legend !' },
  '3.5T': googleTextReviews[0],
  // Read from the Google listing by Local Falcon API, 24 Dec 2026.
  larger: { name: 'Lewis Edmonds', date: '21 Dec 2026', text: 'First time using Build Hire over the past weekend . Service is quick/ easy , float was cheap aswell no comparison to competitors ! Cost wise the best I’ve seen with over 15 years excavating.Overall service is above and beyond ! Machinery well looked after !! Let the team know I didn’t need Sunday just half of Monday and Saturday there was no issue whatsoever!\nIf there were more than 5stars I could give I would !!\n\nGreat buisness , great guys even the float driver was respectful and well mannered !! very easy to deal with !! Would be my go to for machine hire now !!! ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️' },
};

// Total reviews on the Google listing (not the number of screenshots above).
// Read 24 Dec 2026 by Local Falcon API: 15 reviews, average 5.0. Update when Google's count changes.
export const googleReviewCount = 15;

export const reviewSrc = (file: number) => `/assets/hire-now/reviews/review-${String(file).padStart(2, '0')}.webp`;

export const googleProfileUrl =
  "https://www.google.com/maps/place/Build+Hire/@-33.9408948,151.1462229,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12b1f5096e47dd:0x7f336a7703f34d66!8m2!3d-33.9408948!4d151.1462229!16s%2Fg%2F11z3_y1zcp";
