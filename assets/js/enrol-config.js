/* ============================================================
   EKATVAHUM · BOOKING & ENROLMENT SETTINGS
   This is the only file you need to edit. Save, push, done.
   ============================================================ */
window.EKAT = {

  /* The sports physio assessment is free and optional in both programmes. The Razorpay form asks yes or no, so the answer is saved with the payment. The price never changes. */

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

    // PLACES. The site doesn't show how many are left. Still change "taken" after every sale,
    // and "start" + "taken" each month: when taken reaches 5, the site offers the next month by itself.
    start: "2027-01-01",             // the group you're filling now (year-month-day)
    places: 5,
    taken: 3,

    // COUPON. The code itself isn't written here because this file is public.
    // To stop it: change this to coupon: null, and deactivate the discounted page in Razorpay.
    // If the full price changes, change the discounted page and these two amounts too.
    coupon: { check: "fe96752a11bc9643", price: "₹17,100", off: "₹1,900" },

    // LONGER PLANS: Levels 1 and 2 together (4 months), or all three (6 months).
    // While payUrl is empty, the button asks for the payment link on WhatsApp. Paste the Razorpay link to take payment directly.
    // Coupon codes work only with the 2-month plan.
    longer: {
      4: { payUrl: "https://rzp.io/rzp/ekatvahum-reset-4-months", price: "₹35,000", month: "₹8,750", off: "₹3,000", levels: "Levels 1 and 2", covers: "food, movement and your nervous system" },
      6: { payUrl: "https://rzp.io/rzp/ekatvahum-reset-6-months", price: "₹48,000", month: "₹8,000", off: "₹9,000", levels: "All 3 levels", covers: "food, movement, your nervous system and stress" },
    },
  },

  /* 3. INTEGRATIVE HOME WORKOUTS
     Open: the button goes to payment. One batch, 8 am IST, up to 5 people, and people can join any day.
     When all 5 places are taken, set waitlist: true.
     The button then opens a short form instead. Also change the "Join any day" text in index.html and programmes.html. */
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
