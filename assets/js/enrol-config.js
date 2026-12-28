/* ============================================================
   EKATVAHUM · BOOKING & ENROLMENT SETTINGS
   This is the only file you need to edit. Save, push, done.
   ============================================================ */
window.EKAT = {

  /* 0. META PIXEL (for Instagram and Facebook ads)
     Paste the Pixel ID here, numbers only. Empty = no tracking at all. */
  metaPixelId: "",

  /* 1. FREE 30-MINUTE CALL (no longer shown on the site)
     Paste your Google Calendar booking page link here, for example
     "https://calendar.app.google/AbC123xyz".
     Leave it empty ("") and the site shows its own day/time picker
     that sends the chosen slot to you on WhatsApp. */
  calendarUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2hHFHRIqPQmbxRgPWfasSmWVXyfgyOSZU3DzN5STPU_k1j8G-mUpwDwo9V65FUqMpW-bH9jPRK",

  // Used by the built-in picker (IST, Monday to Saturday)
  callDays: [1, 2, 3, 4, 5, 6],      // 0 = Sunday
  callStart: "10:00",
  callEnd: "18:00",                  // last call starts 30 min before this
  callLength: 30,                    // minutes
  daysAhead: 6,                      // how many bookable days to show

  /* 2. LIFESTYLE RESET
     The button goes straight to this Razorpay page.
     Set waitlist: true to switch it to a "Join the waitlist" form instead. */
  reset: {
    payUrl: "https://rzp.io/rzp/ekatvahum-reset-60",
    price: "₹19,000",                // shown on the card. Empty = not shown
    waitlist: false,

    // PLACES. Change "taken" after every sale, and "start" + "taken" each month.
    // When taken reaches 5, the site offers the next month by itself.
    // If the start date has passed and you forgot to update it, the site hides
    // the number and only says when the next group starts, so it's never wrong.
    start: "2027-01-01",             // the group you're filling now (year-month-day)
    places: 5,
    taken: 3,

    // COUPON. The code itself isn't written here because this file is public.
    // To stop it: change this to coupon: null, and deactivate the discounted page in Razorpay.
    // If the full price changes, change the discounted page and these two amounts too.
    coupon: { check: "fe96752a11bc9643", price: "₹17,100", off: "₹1,900" },

    // WITHOUT THE PHYSIO SESSION. The payment step has a tick box for the physio.
    // Unticked, the person pays this price on its own Razorpay page, and coupon codes are off.
    // To remove the choice: noPhysio: null.
    noPhysio: { payUrl: "https://rzp.io/rzp/ekatvahum-reset-no-physio", price: "₹17,999", off: "₹1,001" },
  },

  /* 3. INTEGRATIVE HOME WORKOUTS
     Open: the button goes to payment. The start date shown is always the next 1st.
     To close it, set waitlist: true (the button then opens a short form instead)
     and change the "Join Home Workouts" and "Open now" text in index.html and programmes.html. */
  hw: {
    payUrl: "https://rzp.io/rzp/ekatvahum-home-40",
    price: "₹18,000",
    waitlist: false,

    // COUPON. The code itself isn't written here because this file is public.
    // To stop it: change this to coupon: null, and deactivate the discounted page in Razorpay.
    // If the full price changes, change the discounted page and these two amounts too.
    coupon: { check: "1098dd73eaa0587d", price: "₹16,800", off: "₹1,200", noPhysio: true },   // this code is for people who don't want the physio check
  },

  /* 4. CLARITY SESSION (one to one, 45 to 55 minutes)
     Used by every "Book" button and the sticky bar at the bottom. */
  consult: {
    payUrl: "https://rzp.io/rzp/ekatvahum-consultation",
    price: "₹1,500",
  },
};
