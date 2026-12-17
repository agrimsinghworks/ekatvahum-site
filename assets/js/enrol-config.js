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

  /* LIVE SEATS
     Seats now count down by themselves: every Razorpay payment is recorded
     by Coach OS, and the site reads the count from this address.
     A new batch starts on the 1st of every month. Its 5 spots open on the
     1st of the month before (so on 1 January, the February batch opens).
     Leave it empty ("") to switch the live count off. */
  seatsApi: "https://coach-os-mocha.vercel.app/api/seats",

  /* 2. LIFESTYLE RESET
     "taken" is only for people who paid OUTSIDE Razorpay (cash, direct UPI):
     add them here by batch month and they come off the live count too. */
  reset: {
    firstStart: "2027-01-01",
    spots: 5,
    taken: {
      // "2027-01": 1,
    },
    payUrl: "https://rzp.io/rzp/ekatvahum-lifestyle-reset", // Razorpay payment page
    price: "₹16,000",                // shown on the card. Empty = not shown
  },

  /* 3. INTEGRATIVE HOME WORKOUTS
     Monthly too: two batches (8 am, 8 pm), 5 seats each. "taken" here is
     also only for payments made outside Razorpay, for the open batch. */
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
