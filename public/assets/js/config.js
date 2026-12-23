/* config.js: the only file you need to edit for business settings. */
'use strict';
const CONFIG = {
  brandName: "Kalikagoj Press",
  tagline: "Sharp print, honest price",
  refPrefix: "PR",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I need a printing quote",
  currency: "৳",
  contact: { phone: "01817807594", email: "jobs@kalikagoj.example", address: "42 Fakirapool Lane, Motijheel, Dhaka 1000", hours: "Saturday to Thursday, 9:00–20:00" },
  vatPercent: 7.5,
  wastagePercent: 5,                       // extra paper for setup and trimming, added to the material cost
  setupFeeDefault: 300,                    // plates and machine setup, used when a product has no setupFee of its own
  /* How much of the base print rate each colour choice costs. "4/0" means four inks on the front, none on the back. */
  printFactor: { "1/0": 0.55, "4/0": 1, "4/1": 1.4, "4/4": 1.7 },
  rush: { percent: 25, hours: 24 },
  delivery: { insideDhaka: 120, outsideDhaka: 250, freeAbove: 5000 },
  maxQty: 100000,
  validDays: 7,                            // how long a quotation stays valid
  weeklyHoliday: 5,                        // 0 = Sunday ... 5 = Friday. Skipped when a ready date is worked out.
  payments: { bkash: "01XXXXXXXXX", nagad: "01XXXXXXXXX", bank: "Sample Bank, account 0000 0000 0000" },
  storageKeys: { quote: "pr.quote.v1", client: "pr.client.v1", saved: "pr.saved.v1", history: "pr.history.v1", tip: "pr.tip.v1", theme: "pr.theme.v1" }
};
