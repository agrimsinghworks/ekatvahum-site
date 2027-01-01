# ekatvahum.com

A static website with no build step, hosted on GitHub Pages. Push to `main` and it updates in about a minute. `CNAME` holds the domain.

- `index.html`: home page, hero, why integrate, my transformation, client transformations, testimonials, the two programmes
- `results.html`: all client reviews and stories
- `organisations.html`: sessions for companies
- `programmes.html`: the three offers, then toggles: comparison, Clarity Session, my notes, questions
- `approach.html`: how we work, the four things, then toggles: why not just a gym, who does what
- `about.html`: Agrim's story and training
- `privacy.html`, `refunds.html`: policies
- `welcome.html`: where Razorpay sends people after they pay (hidden from Google)
- `assets/js/enrol-config.js`: prices, payment links, places taken and start dates. **This is the file you change each month.**
- `assets/js/main.js`: enquiry form, "Before you pay" panel, client stories, menu
- `assets/css/style.css`: colours, fonts and layout. The palette is at the top
- `sitemap.xml`, `robots.txt`: for Google

Preview locally: `python3 -m http.server 4321` in this folder, then open http://127.0.0.1:4321

After changing the CSS or JS, change the `?v=` number in every HTML file so visitors get the new version.

## Each month

In `enrol-config.js`, set `reset.start` to the new date and `reset.taken` to 0. After each sale, add 1 to `taken`. The site never shows the number. At 5 it offers the next month by itself.

Home Workouts is open for payment. To close it, set `hw.waitlist: true` and change the "Join Home Workouts" and "Join any day" text in `index.html` and `programmes.html`.

## Measuring the funnel

Nothing is tracked until `metaPixelId` is filled in. Every step also fires a browser event called `ekat:track`, so another analytics tool can be connected later without changing the pages.

| Step | Event | Extra detail |
|---|---|---|
| Opens a page | `ViewHome`, `ViewApproach`, `ViewProgrammes`, `ViewAbout`, `ViewResults`, `ViewOrganisations` | none |
| Picks a programme | `SelectProgramme` | reset, hw or consult |
| Reads the terms | `BeforeYouPay` | programme |
| Goes to Razorpay | `InitiateCheckout` | programme |
| Opens the enquiry form | `EnquiryStart` | programme, team or unsure |
| Sends it to WhatsApp | `Lead` | same |
| Taps a WhatsApp link | `Contact` | none |
| Uses a coupon code | `CouponApplied` | programme |
| Lands on the thank-you page | `PaymentReturn` | none |

The funnel to watch: ViewHome → SelectProgramme → BeforeYouPay → InitiateCheckout → PaymentReturn.

`Lead` means the person opened WhatsApp with their message ready. It can't tell whether they pressed send. `PaymentReturn` means the page was opened: check real payments in Razorpay.

Never add names, phone numbers, goals or anything about health to these events.

## Writing rules

All copy follows the humane-writing skill (built from Wikipedia's "Signs of AI writing").
