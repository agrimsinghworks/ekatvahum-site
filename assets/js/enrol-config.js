/* ============================================================
   EKATVAHUM · BOOKING & ENROLMENT SETTINGS
   This is the only file you need to edit. Save, push, done.
   ============================================================ */
window.EKAT = {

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
     Spots open on the 1st and the 15th of every month, from firstStart.
     When a start date fills up, change its number in "taken". */
  reset: {
    firstStart: "2027-01-01",
    spots: 5,
    taken: {
      "2027-01-01": 0,
      // "2027-01-15": 0,
    },
    payUrl: "https://rzp.io/rzp/ekatvahum-lifestyle-reset", // Razorpay payment page
    price: "₹15,000",                // shown on the card. Empty = not shown
  },

  /* 3. INTEGRATIVE HOME WORKOUTS */
  hw: {
    start: "2027-01-01",
    seatsPerBatch: 5,
    batches: {
      // One Razorpay page for both batches; it asks which batch
      am: { label: "8 am IST", taken: 0, payUrl: "https://rzp.io/rzp/ekatvahum-home-workouts" },
      pm: { label: "8 pm IST", taken: 0, payUrl: "https://rzp.io/rzp/ekatvahum-home-workouts" },
    },
    price: "₹16,000",
  },

  /* 4. PAID 45-MINUTE WELLBEING CONSULTATION
     Used by every "Book" button and the sticky bar at the bottom. */
  consult: {
    payUrl: "https://rzp.io/rzp/ekatvahum-consultation",
    price: "₹1,000",
  },
};
