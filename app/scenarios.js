// Experimental materials for Assignment 2.
//
// Every scenario exists in two twins built from the same rules:
//   code: a short Python-like function (one rule per line)
//   text: the same rules written as plain sentences (one rule per line)
//
// Fields
//   id        scenario id (P = practice, S = measured)
//   set       "A" or "B" (measured scenarios only; used for counterbalancing)
//   truth     "correct"   = only the requested change was made  (right answer: Yes)
//             "incorrect" = at least one unintended change too  (right answer: No)
//   kind      kind of unintended change: none | value | condition | removed | added
//   position  where the unintended change sits:
//               adjacent = on the rule right next to the requested change (one highlighted area)
//               top / bottom = separate from the requested change (two highlighted areas)
//   hunks     number of separate highlighted areas in the diff (1 or 2)
//   request   the change request shown to the participant (identical in both tracks)
//
// Set A and Set B each hold 4 correct and 4 incorrect scenarios, one of each kind
// of unintended change. Counting highlighted areas never gives the answer away:
// in every set, 2 correct and 2 incorrect scenarios have 1 area, and 2 of each have 2.
// Each kind is adjacent in one set and separate in the other; separate changes are
// at the top twice and at the bottom twice.

const PRACTICE = [
  {
    id: "P1", truth: "incorrect", kind: "value", position: "adjacent", hunks: 1,
    request: "Raise the child age limit from 12 to 14; keep all other fares unchanged.",
    code: {
      before: ["def fare(age, student):", "    if age < 12: return 5", "    if student: return 8", "    return 10"],
      after:  ["def fare(age, student):", "    if age < 14: return 5", "    if student: return 9", "    return 10"],
    },
    text: {
      before: ["Visitors younger than 12 pay CHF 5.", "Otherwise, students pay CHF 8.", "Everyone else pays CHF 10."],
      after:  ["Visitors younger than 14 pay CHF 5.", "Otherwise, students pay CHF 9.", "Everyone else pays CHF 10."],
    },
  },
  {
    id: "P2", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Lower the express price from CHF 12 to CHF 11; keep everything else unchanged.",
    code: {
      before: ["def laundry_price(kg, express):", "    if express: return 12", "    if kg > 8: return 10", "    return 7"],
      after:  ["def laundry_price(kg, express):", "    if express: return 11", "    if kg > 8: return 10", "    return 7"],
    },
    text: {
      before: ["Express washes cost CHF 12.", "Otherwise, loads heavier than 8 kg cost CHF 10.", "All other loads cost CHF 7."],
      after:  ["Express washes cost CHF 11.", "Otherwise, loads heavier than 8 kg cost CHF 10.", "All other loads cost CHF 7."],
    },
  },
  {
    id: "P3", truth: "incorrect", kind: "removed", position: "top", hunks: 2,
    request: "Raise the adult price from CHF 20 to CHF 22; keep everything else unchanged.",
    code: {
      before: ["def zoo_ticket(age, group):", "    if age < 4: return 0", "    if group: return 15", "    if age < 16: return 12", "    return 20"],
      after:  ["def zoo_ticket(age, group):", "    if age < 4: return 0", "    if age < 16: return 12", "    return 22"],
    },
    text: {
      before: ["Children younger than 4 enter for free.", "Otherwise, group members pay CHF 15.", "Otherwise, children younger than 16 pay CHF 12.", "Everyone else pays CHF 20."],
      after:  ["Children younger than 4 enter for free.", "Otherwise, children younger than 16 pay CHF 12.", "Everyone else pays CHF 22."],
    },
  },
  {
    id: "P4", truth: "correct", kind: "none", position: null, hunks: 2,
    request: "Allow 15 books from 3 years of membership instead of 5 years, and raise the basic limit from 5 to 6 books; keep everything else unchanged.",
    code: {
      before: ["def max_books(member_years):", "    if member_years >= 5: return 15", "    if member_years >= 1: return 10", "    return 5"],
      after:  ["def max_books(member_years):", "    if member_years >= 3: return 15", "    if member_years >= 1: return 10", "    return 6"],
    },
    text: {
      before: ["Members for 5 years or more may borrow 15 books.", "Otherwise, members for 1 year or more may borrow 10 books.", "All other members may borrow 5 books."],
      after:  ["Members for 3 years or more may borrow 15 books.", "Otherwise, members for 1 year or more may borrow 10 books.", "All other members may borrow 6 books."],
    },
  },
  {
    id: "P5", truth: "incorrect", kind: "condition", position: "bottom", hunks: 2,
    request: "Let children younger than 7 travel for free instead of younger than 6; keep everything else unchanged.",
    code: {
      before: ["def bus_pass(age, student):", "    if age < 6: return 0", "    if student: return 30", "    if age >= 65: return 40", "    return 70"],
      after:  ["def bus_pass(age, student):", "    if age < 7: return 0", "    if student: return 30", "    if age > 65: return 40", "    return 70"],
    },
    text: {
      before: ["Children younger than 6 travel for free.", "Otherwise, students pay CHF 30.", "Otherwise, passengers aged 65 or older pay CHF 40.", "Everyone else pays CHF 70."],
      after:  ["Children younger than 7 travel for free.", "Otherwise, students pay CHF 30.", "Otherwise, passengers older than 65 pay CHF 40.", "Everyone else pays CHF 70."],
    },
  },
  {
    id: "P6", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Add a rule that orders of 10 or more loaves cost CHF 3 per loaf; keep everything else unchanged.",
    code: {
      before: ["def bread_price(loaves, after_6pm):", "    if after_6pm: return 2 * loaves", "    return 4 * loaves"],
      after:  ["def bread_price(loaves, after_6pm):", "    if after_6pm: return 2 * loaves", "    if loaves >= 10: return 3 * loaves", "    return 4 * loaves"],
    },
    text: {
      before: ["Bread bought after 18:00 costs CHF 2 per loaf.", "All other bread costs CHF 4 per loaf."],
      after:  ["Bread bought after 18:00 costs CHF 2 per loaf.", "Otherwise, orders of 10 or more loaves cost CHF 3 per loaf.", "All other bread costs CHF 4 per loaf."],
    },
  },
];

const SCENARIOS = [
  // ---------------- Set A ----------------
  {
    id: "S01", set: "A", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Make parking free for stays of up to 2 hours instead of 1 hour; keep everything else unchanged.",
    code: {
      before: ["def parking_fee(hours, resident):", "    if hours <= 1: return 0", "    if resident: return 2 * hours", "    if hours > 8: return 25", "    return 4 * hours"],
      after:  ["def parking_fee(hours, resident):", "    if hours <= 2: return 0", "    if resident: return 2 * hours", "    if hours > 8: return 25", "    return 4 * hours"],
    },
    text: {
      before: ["Parking for 1 hour or less is free.", "Otherwise, residents pay CHF 2 per hour.", "Otherwise, parking for more than 8 hours costs a flat CHF 25.", "Everyone else pays CHF 4 per hour."],
      after:  ["Parking for 2 hours or less is free.", "Otherwise, residents pay CHF 2 per hour.", "Otherwise, parking for more than 8 hours costs a flat CHF 25.", "Everyone else pays CHF 4 per hour."],
    },
  },
  {
    id: "S02", set: "A", truth: "incorrect", kind: "value", position: "adjacent", hunks: 1,
    request: "Extend the grace period from 3 to 5 days; keep all fines unchanged.",
    code: {
      before: ["def late_fine(days, member):", "    if days <= 3: return 0", "    if member: return 0.5 * days", "    if days > 30: return 20", "    return 1 * days"],
      after:  ["def late_fine(days, member):", "    if days <= 5: return 0", "    if member: return 0.6 * days", "    if days > 30: return 20", "    return 1 * days"],
    },
    text: {
      before: ["Books returned up to 3 days late have no fine.", "Otherwise, members pay CHF 0.50 per late day.", "Otherwise, books more than 30 days late cost a flat CHF 20.", "Everyone else pays CHF 1 per late day."],
      after:  ["Books returned up to 5 days late have no fine.", "Otherwise, members pay CHF 0.60 per late day.", "Otherwise, books more than 30 days late cost a flat CHF 20.", "Everyone else pays CHF 1 per late day."],
    },
  },
  {
    id: "S03", set: "A", truth: "incorrect", kind: "condition", position: "adjacent", hunks: 1,
    request: "Close the gym at 23:00 instead of 22:00; keep all other rules unchanged.",
    code: {
      before: ["def can_enter(age, member, hour):", "    if not member: return False", "    if age < 16: return False", "    if hour < 6 or hour > 22: return False", "    return True"],
      after:  ["def can_enter(age, member, hour):", "    if not member: return False", "    if age <= 16: return False", "    if hour < 6 or hour > 23: return False", "    return True"],
    },
    text: {
      before: ["Visitors who are not members may not enter.", "Visitors younger than 16 may not enter.", "Nobody may enter before 6:00 or after 22:00.", "Everyone else may enter."],
      after:  ["Visitors who are not members may not enter.", "Visitors aged 16 or younger may not enter.", "Nobody may enter before 6:00 or after 23:00.", "Everyone else may enter."],
    },
  },
  {
    id: "S04", set: "A", truth: "incorrect", kind: "removed", position: "bottom", hunks: 2,
    request: "Raise the price for parcels heavier than 20 kg from CHF 40 to CHF 45; keep everything else unchanged.",
    code: {
      before: ["def shipping_cost(weight, express):", "    if weight > 20: return 40", "    if express: return 15", "    if weight > 5: return 9", "    return 6"],
      after:  ["def shipping_cost(weight, express):", "    if weight > 20: return 45", "    if express: return 15", "    return 6"],
    },
    text: {
      before: ["Parcels heavier than 20 kg cost CHF 40.", "Otherwise, express parcels cost CHF 15.", "Otherwise, parcels heavier than 5 kg cost CHF 9.", "All other parcels cost CHF 6."],
      after:  ["Parcels heavier than 20 kg cost CHF 45.", "Otherwise, express parcels cost CHF 15.", "All other parcels cost CHF 6."],
    },
  },
  {
    id: "S05", set: "A", truth: "incorrect", kind: "added", position: "top", hunks: 2,
    request: "Raise the standard registration fee from CHF 60 to CHF 70; keep everything else unchanged.",
    code: {
      before: ["def registration_fee(age, early, student):", "    if early: return 30", "    if student: return 40", "    if age >= 65: return 45", "    return 60"],
      after:  ["def registration_fee(age, early, student):", "    if age < 12: return 0", "    if early: return 30", "    if student: return 40", "    if age >= 65: return 45", "    return 70"],
    },
    text: {
      before: ["Early registrations cost CHF 30.", "Otherwise, students pay CHF 40.", "Otherwise, participants aged 65 or older pay CHF 45.", "Everyone else pays CHF 60."],
      after:  ["Children younger than 12 register for free.", "Early registrations cost CHF 30.", "Otherwise, students pay CHF 40.", "Otherwise, participants aged 65 or older pay CHF 45.", "Everyone else pays CHF 70."],
    },
  },
  {
    id: "S06", set: "A", truth: "correct", kind: "none", position: null, hunks: 2,
    request: "Lower the night-time price from CHF 0.18 to CHF 0.17 per kWh and the basic price from CHF 0.28 to CHF 0.27 per kWh; keep everything else unchanged.",
    code: {
      before: ["def energy_price(kwh, night):", "    if night: return 0.18 * kwh", "    if kwh > 500: return 0.22 * kwh", "    if kwh > 200: return 0.25 * kwh", "    return 0.28 * kwh"],
      after:  ["def energy_price(kwh, night):", "    if night: return 0.17 * kwh", "    if kwh > 500: return 0.22 * kwh", "    if kwh > 200: return 0.25 * kwh", "    return 0.27 * kwh"],
    },
    text: {
      before: ["Night-time electricity costs CHF 0.18 per kWh.", "Otherwise, usage above 500 kWh costs CHF 0.22 per kWh.", "Otherwise, usage above 200 kWh costs CHF 0.25 per kWh.", "All other usage costs CHF 0.28 per kWh."],
      after:  ["Night-time electricity costs CHF 0.17 per kWh.", "Otherwise, usage above 500 kWh costs CHF 0.22 per kWh.", "Otherwise, usage above 200 kWh costs CHF 0.25 per kWh.", "All other usage costs CHF 0.27 per kWh."],
    },
  },
  {
    id: "S07", set: "A", truth: "correct", kind: "none", position: null, hunks: 2,
    request: "Apply the flat day price to bike rentals longer than 5 hours instead of 6 hours, and raise the weekend price from CHF 6 to CHF 7 per hour; keep everything else unchanged.",
    code: {
      before: ["def bike_rental(hours, student, weekend):", "    if hours > 6: return 30", "    if student: return 3 * hours", "    if weekend: return 6 * hours", "    return 5 * hours"],
      after:  ["def bike_rental(hours, student, weekend):", "    if hours > 5: return 30", "    if student: return 3 * hours", "    if weekend: return 7 * hours", "    return 5 * hours"],
    },
    text: {
      before: ["Rentals longer than 6 hours cost a flat CHF 30.", "Otherwise, students pay CHF 3 per hour.", "Otherwise, weekend rentals cost CHF 6 per hour.", "All other rentals cost CHF 5 per hour."],
      after:  ["Rentals longer than 5 hours cost a flat CHF 30.", "Otherwise, students pay CHF 3 per hour.", "Otherwise, weekend rentals cost CHF 7 per hour.", "All other rentals cost CHF 5 per hour."],
    },
  },
  {
    id: "S08", set: "A", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Add a rule that visitors aged 65 or older pay CHF 5; keep all other prices unchanged.",
    code: {
      before: ["def pool_ticket(age, evening):", "    if age < 6: return 0", "    if evening: return 4", "    if age < 16: return 5", "    return 8"],
      after:  ["def pool_ticket(age, evening):", "    if age < 6: return 0", "    if evening: return 4", "    if age < 16: return 5", "    if age >= 65: return 5", "    return 8"],
    },
    text: {
      before: ["Children younger than 6 swim for free.", "Otherwise, evening tickets cost CHF 4.", "Otherwise, children younger than 16 pay CHF 5.", "Everyone else pays CHF 8."],
      after:  ["Children younger than 6 swim for free.", "Otherwise, evening tickets cost CHF 4.", "Otherwise, children younger than 16 pay CHF 5.", "Otherwise, visitors aged 65 or older pay CHF 5.", "Everyone else pays CHF 8."],
    },
  },

  // ---------------- Set B ----------------
  {
    id: "S09", set: "B", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Raise the IMAX price from CHF 22 to CHF 24; keep everything else unchanged.",
    code: {
      before: ["def cinema_ticket(age, day, imax):", "    if imax: return 22", "    if age < 12: return 10", "    if day == \"Tuesday\": return 12", "    return 16"],
      after:  ["def cinema_ticket(age, day, imax):", "    if imax: return 24", "    if age < 12: return 10", "    if day == \"Tuesday\": return 12", "    return 16"],
    },
    text: {
      before: ["IMAX screenings cost CHF 22.", "Otherwise, children younger than 12 pay CHF 10.", "Otherwise, tickets on Tuesdays cost CHF 12.", "All other tickets cost CHF 16."],
      after:  ["IMAX screenings cost CHF 24.", "Otherwise, children younger than 12 pay CHF 10.", "Otherwise, tickets on Tuesdays cost CHF 12.", "All other tickets cost CHF 16."],
    },
  },
  {
    id: "S10", set: "B", truth: "incorrect", kind: "value", position: "top", hunks: 2,
    request: "Raise the minimum fare for trips shorter than 2 km from CHF 10 to CHF 12; keep everything else unchanged.",
    code: {
      before: ["def taxi_fare(km, night):", "    if km > 50: return 150", "    if night: return 4 * km", "    if km < 2: return 10", "    return 3 * km"],
      after:  ["def taxi_fare(km, night):", "    if km > 50: return 160", "    if night: return 4 * km", "    if km < 2: return 12", "    return 3 * km"],
    },
    text: {
      before: ["Trips longer than 50 km cost a flat CHF 150.", "Otherwise, night trips cost CHF 4 per km.", "Otherwise, trips shorter than 2 km cost CHF 10.", "All other trips cost CHF 3 per km."],
      after:  ["Trips longer than 50 km cost a flat CHF 160.", "Otherwise, night trips cost CHF 4 per km.", "Otherwise, trips shorter than 2 km cost CHF 12.", "All other trips cost CHF 3 per km."],
    },
  },
  {
    id: "S11", set: "B", truth: "incorrect", kind: "condition", position: "bottom", hunks: 2,
    request: "Lower the minimum number of credits from 30 to 24; keep all other rules unchanged.",
    code: {
      before: ["def can_enroll(credits, grade, year):", "    if credits < 30: return False", "    if year < 2: return False", "    if grade < 4.5: return False", "    return True"],
      after:  ["def can_enroll(credits, grade, year):", "    if credits < 24: return False", "    if year < 2: return False", "    if grade <= 4.5: return False", "    return True"],
    },
    text: {
      before: ["Students with fewer than 30 credits may not enroll.", "First-year students may not enroll.", "Students with a grade average below 4.5 may not enroll.", "All other students may enroll."],
      after:  ["Students with fewer than 24 credits may not enroll.", "First-year students may not enroll.", "Students with a grade average of 4.5 or below may not enroll.", "All other students may enroll."],
    },
  },
  {
    id: "S12", set: "B", truth: "incorrect", kind: "removed", position: "adjacent", hunks: 1,
    request: "Lower the standard room rate from CHF 140 to CHF 130 per night; keep everything else unchanged.",
    code: {
      before: ["def room_rate(nights, member, season):", "    if season == \"high\": return 180", "    if member: return 120", "    if nights >= 7: return 110", "    return 140"],
      after:  ["def room_rate(nights, member, season):", "    if season == \"high\": return 180", "    if member: return 120", "    return 130"],
    },
    text: {
      before: ["In high season the room rate is CHF 180 per night.", "Otherwise, members pay CHF 120 per night.", "Otherwise, stays of 7 nights or more cost CHF 110 per night.", "All other stays cost CHF 140 per night."],
      after:  ["In high season the room rate is CHF 180 per night.", "Otherwise, members pay CHF 120 per night.", "All other stays cost CHF 130 per night."],
    },
  },
  {
    id: "S13", set: "B", truth: "incorrect", kind: "added", position: "adjacent", hunks: 1,
    request: "Lower the roaming price from CHF 10 to CHF 8 per GB; keep everything else unchanged.",
    code: {
      before: ["def data_charge(gb, roaming):", "    if roaming: return 10 * gb", "    if gb <= 5: return 0", "    if gb <= 20: return 15", "    return 25"],
      after:  ["def data_charge(gb, roaming):", "    if roaming: return 8 * gb", "    if gb > 50: return 40", "    if gb <= 5: return 0", "    if gb <= 20: return 15", "    return 25"],
    },
    text: {
      before: ["Roaming data costs CHF 10 per GB.", "Otherwise, up to 5 GB is included at no charge.", "Otherwise, up to 20 GB costs CHF 15.", "All other usage costs CHF 25."],
      after:  ["Roaming data costs CHF 8 per GB.", "Otherwise, more than 50 GB costs CHF 40.", "Otherwise, up to 5 GB is included at no charge.", "Otherwise, up to 20 GB costs CHF 15.", "All other usage costs CHF 25."],
    },
  },
  {
    id: "S14", set: "B", truth: "correct", kind: "none", position: null, hunks: 1,
    request: "Remove the special ski pass price for locals; keep everything else unchanged.",
    code: {
      before: ["def ski_pass(age, half_day, local):", "    if age < 6: return 0", "    if local: return 35", "    if half_day: return 40", "    return 60"],
      after:  ["def ski_pass(age, half_day, local):", "    if age < 6: return 0", "    if half_day: return 40", "    return 60"],
    },
    text: {
      before: ["Children younger than 6 ski for free.", "Otherwise, locals pay CHF 35.", "Otherwise, half-day passes cost CHF 40.", "Everyone else pays CHF 60."],
      after:  ["Children younger than 6 ski for free.", "Otherwise, half-day passes cost CHF 40.", "Everyone else pays CHF 60."],
    },
  },
  {
    id: "S15", set: "B", truth: "correct", kind: "none", position: null, hunks: 2,
    request: "Make delivery free for orders of CHF 40 or more instead of CHF 50 or more, and lower the fee for deliveries further than 10 km from CHF 9 to CHF 8; keep everything else unchanged.",
    code: {
      before: ["def delivery_fee(order_total, member, distance):", "    if order_total >= 50: return 0", "    if member: return 3", "    if distance > 10: return 9", "    return 6"],
      after:  ["def delivery_fee(order_total, member, distance):", "    if order_total >= 40: return 0", "    if member: return 3", "    if distance > 10: return 8", "    return 6"],
    },
    text: {
      before: ["Orders of CHF 50 or more are delivered for free.", "Otherwise, members pay CHF 3 for delivery.", "Otherwise, deliveries further than 10 km cost CHF 9.", "All other deliveries cost CHF 6."],
      after:  ["Orders of CHF 40 or more are delivered for free.", "Otherwise, members pay CHF 3 for delivery.", "Otherwise, deliveries further than 10 km cost CHF 8.", "All other deliveries cost CHF 6."],
    },
  },
  {
    id: "S16", set: "B", truth: "correct", kind: "none", position: null, hunks: 2,
    request: "Lower the VIP price from CHF 150 to CHF 140 and the presale price from CHF 55 to CHF 50; keep everything else unchanged.",
    code: {
      before: ["def concert_ticket(age, vip, presale):", "    if vip: return 150", "    if age < 18: return 35", "    if presale: return 55", "    return 65"],
      after:  ["def concert_ticket(age, vip, presale):", "    if vip: return 140", "    if age < 18: return 35", "    if presale: return 50", "    return 65"],
    },
    text: {
      before: ["VIP tickets cost CHF 150.", "Otherwise, visitors younger than 18 pay CHF 35.", "Otherwise, presale tickets cost CHF 55.", "All other tickets cost CHF 65."],
      after:  ["VIP tickets cost CHF 140.", "Otherwise, visitors younger than 18 pay CHF 35.", "Otherwise, presale tickets cost CHF 50.", "All other tickets cost CHF 65."],
    },
  },
];

if (typeof module !== "undefined") module.exports = { PRACTICE, SCENARIOS };
