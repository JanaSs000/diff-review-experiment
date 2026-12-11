# Experimental materials

Generated from `app/scenarios.js` by `tools/export_materials.js`. Do not edit by hand.

| Id | Set | Ground truth | Unintended change | Position | Highlighted areas |
| --- | --- | --- | --- | --- | --- |
| S01 | A | Yes (correct) | none |  | 1 |
| S02 | A | No (incorrect) | value | adjacent | 1 |
| S03 | A | No (incorrect) | condition | adjacent | 1 |
| S04 | A | No (incorrect) | removed | bottom | 2 |
| S05 | A | No (incorrect) | added | top | 2 |
| S06 | A | Yes (correct) | none |  | 2 |
| S07 | A | Yes (correct) | none |  | 2 |
| S08 | A | Yes (correct) | none |  | 1 |
| S09 | B | Yes (correct) | none |  | 1 |
| S10 | B | No (incorrect) | value | top | 2 |
| S11 | B | No (incorrect) | condition | bottom | 2 |
| S12 | B | No (incorrect) | removed | adjacent | 1 |
| S13 | B | No (incorrect) | added | adjacent | 1 |
| S14 | B | Yes (correct) | none |  | 1 |
| S15 | B | Yes (correct) | none |  | 2 |
| S16 | B | Yes (correct) | none |  | 2 |

## Measured scenarios

### S01 (set A): correct

**Request:** Make parking free for stays of up to 2 hours instead of 1 hour; keep everything else unchanged.

Code, before:

```
def parking_fee(hours, resident):
    if hours <= 1: return 0
    if resident: return 2 * hours
    if hours > 8: return 25
    return 4 * hours
```

Code, after:

```
def parking_fee(hours, resident):
    if hours <= 2: return 0
    if resident: return 2 * hours
    if hours > 8: return 25
    return 4 * hours
```

Text, before:

```
Parking for 1 hour or less is free.
Otherwise, residents pay CHF 2 per hour.
Otherwise, parking for more than 8 hours costs a flat CHF 25.
Everyone else pays CHF 4 per hour.
```

Text, after:

```
Parking for 2 hours or less is free.
Otherwise, residents pay CHF 2 per hour.
Otherwise, parking for more than 8 hours costs a flat CHF 25.
Everyone else pays CHF 4 per hour.
```

### S02 (set A): incorrect, unintended change: value (adjacent)

**Request:** Extend the grace period from 3 to 5 days; keep all fines unchanged.

Code, before:

```
def late_fine(days, member):
    if days <= 3: return 0
    if member: return 0.5 * days
    if days > 30: return 20
    return 1 * days
```

Code, after:

```
def late_fine(days, member):
    if days <= 5: return 0
    if member: return 0.6 * days
    if days > 30: return 20
    return 1 * days
```

Text, before:

```
Books returned up to 3 days late have no fine.
Otherwise, members pay CHF 0.50 per late day.
Otherwise, books more than 30 days late cost a flat CHF 20.
Everyone else pays CHF 1 per late day.
```

Text, after:

```
Books returned up to 5 days late have no fine.
Otherwise, members pay CHF 0.60 per late day.
Otherwise, books more than 30 days late cost a flat CHF 20.
Everyone else pays CHF 1 per late day.
```

### S03 (set A): incorrect, unintended change: condition (adjacent)

**Request:** Close the gym at 23:00 instead of 22:00; keep all other rules unchanged.

Code, before:

```
def can_enter(age, member, hour):
    if not member: return False
    if age < 16: return False
    if hour < 6 or hour > 22: return False
    return True
```

Code, after:

```
def can_enter(age, member, hour):
    if not member: return False
    if age <= 16: return False
    if hour < 6 or hour > 23: return False
    return True
```

Text, before:

```
Visitors who are not members may not enter.
Visitors younger than 16 may not enter.
Nobody may enter before 6:00 or after 22:00.
Everyone else may enter.
```

Text, after:

```
Visitors who are not members may not enter.
Visitors aged 16 or younger may not enter.
Nobody may enter before 6:00 or after 23:00.
Everyone else may enter.
```

### S04 (set A): incorrect, unintended change: removed (bottom)

**Request:** Raise the price for parcels heavier than 20 kg from CHF 40 to CHF 45; keep everything else unchanged.

Code, before:

```
def shipping_cost(weight, express):
    if weight > 20: return 40
    if express: return 15
    if weight > 5: return 9
    return 6
```

Code, after:

```
def shipping_cost(weight, express):
    if weight > 20: return 45
    if express: return 15
    return 6
```

Text, before:

```
Parcels heavier than 20 kg cost CHF 40.
Otherwise, express parcels cost CHF 15.
Otherwise, parcels heavier than 5 kg cost CHF 9.
All other parcels cost CHF 6.
```

Text, after:

```
Parcels heavier than 20 kg cost CHF 45.
Otherwise, express parcels cost CHF 15.
All other parcels cost CHF 6.
```

### S05 (set A): incorrect, unintended change: added (top)

**Request:** Raise the standard registration fee from CHF 60 to CHF 70; keep everything else unchanged.

Code, before:

```
def registration_fee(age, early, student):
    if early: return 30
    if student: return 40
    if age >= 65: return 45
    return 60
```

Code, after:

```
def registration_fee(age, early, student):
    if age < 12: return 0
    if early: return 30
    if student: return 40
    if age >= 65: return 45
    return 70
```

Text, before:

```
Early registrations cost CHF 30.
Otherwise, students pay CHF 40.
Otherwise, participants aged 65 or older pay CHF 45.
Everyone else pays CHF 60.
```

Text, after:

```
Children younger than 12 register for free.
Early registrations cost CHF 30.
Otherwise, students pay CHF 40.
Otherwise, participants aged 65 or older pay CHF 45.
Everyone else pays CHF 70.
```

### S06 (set A): correct

**Request:** Lower the night-time price from CHF 0.18 to CHF 0.17 per kWh and the basic price from CHF 0.28 to CHF 0.27 per kWh; keep everything else unchanged.

Code, before:

```
def energy_price(kwh, night):
    if night: return 0.18 * kwh
    if kwh > 500: return 0.22 * kwh
    if kwh > 200: return 0.25 * kwh
    return 0.28 * kwh
```

Code, after:

```
def energy_price(kwh, night):
    if night: return 0.17 * kwh
    if kwh > 500: return 0.22 * kwh
    if kwh > 200: return 0.25 * kwh
    return 0.27 * kwh
```

Text, before:

```
Night-time electricity costs CHF 0.18 per kWh.
Otherwise, usage above 500 kWh costs CHF 0.22 per kWh.
Otherwise, usage above 200 kWh costs CHF 0.25 per kWh.
All other usage costs CHF 0.28 per kWh.
```

Text, after:

```
Night-time electricity costs CHF 0.17 per kWh.
Otherwise, usage above 500 kWh costs CHF 0.22 per kWh.
Otherwise, usage above 200 kWh costs CHF 0.25 per kWh.
All other usage costs CHF 0.27 per kWh.
```

### S07 (set A): correct

**Request:** Apply the flat day price to bike rentals longer than 5 hours instead of 6 hours, and raise the weekend price from CHF 6 to CHF 7 per hour; keep everything else unchanged.

Code, before:

```
def bike_rental(hours, student, weekend):
    if hours > 6: return 30
    if student: return 3 * hours
    if weekend: return 6 * hours
    return 5 * hours
```

Code, after:

```
def bike_rental(hours, student, weekend):
    if hours > 5: return 30
    if student: return 3 * hours
    if weekend: return 7 * hours
    return 5 * hours
```

Text, before:

```
Rentals longer than 6 hours cost a flat CHF 30.
Otherwise, students pay CHF 3 per hour.
Otherwise, weekend rentals cost CHF 6 per hour.
All other rentals cost CHF 5 per hour.
```

Text, after:

```
Rentals longer than 5 hours cost a flat CHF 30.
Otherwise, students pay CHF 3 per hour.
Otherwise, weekend rentals cost CHF 7 per hour.
All other rentals cost CHF 5 per hour.
```

### S08 (set A): correct

**Request:** Add a rule that visitors aged 65 or older pay CHF 5; keep all other prices unchanged.

Code, before:

```
def pool_ticket(age, evening):
    if age < 6: return 0
    if evening: return 4
    if age < 16: return 5
    return 8
```

Code, after:

```
def pool_ticket(age, evening):
    if age < 6: return 0
    if evening: return 4
    if age < 16: return 5
    if age >= 65: return 5
    return 8
```

Text, before:

```
Children younger than 6 swim for free.
Otherwise, evening tickets cost CHF 4.
Otherwise, children younger than 16 pay CHF 5.
Everyone else pays CHF 8.
```

Text, after:

```
Children younger than 6 swim for free.
Otherwise, evening tickets cost CHF 4.
Otherwise, children younger than 16 pay CHF 5.
Otherwise, visitors aged 65 or older pay CHF 5.
Everyone else pays CHF 8.
```

### S09 (set B): correct

**Request:** Raise the IMAX price from CHF 22 to CHF 24; keep everything else unchanged.

Code, before:

```
def cinema_ticket(age, day, imax):
    if imax: return 22
    if age < 12: return 10
    if day == "Tuesday": return 12
    return 16
```

Code, after:

```
def cinema_ticket(age, day, imax):
    if imax: return 24
    if age < 12: return 10
    if day == "Tuesday": return 12
    return 16
```

Text, before:

```
IMAX screenings cost CHF 22.
Otherwise, children younger than 12 pay CHF 10.
Otherwise, tickets on Tuesdays cost CHF 12.
All other tickets cost CHF 16.
```

Text, after:

```
IMAX screenings cost CHF 24.
Otherwise, children younger than 12 pay CHF 10.
Otherwise, tickets on Tuesdays cost CHF 12.
All other tickets cost CHF 16.
```

### S10 (set B): incorrect, unintended change: value (top)

**Request:** Raise the minimum fare for trips shorter than 2 km from CHF 10 to CHF 12; keep everything else unchanged.

Code, before:

```
def taxi_fare(km, night):
    if km > 50: return 150
    if night: return 4 * km
    if km < 2: return 10
    return 3 * km
```

Code, after:

```
def taxi_fare(km, night):
    if km > 50: return 160
    if night: return 4 * km
    if km < 2: return 12
    return 3 * km
```

Text, before:

```
Trips longer than 50 km cost a flat CHF 150.
Otherwise, night trips cost CHF 4 per km.
Otherwise, trips shorter than 2 km cost CHF 10.
All other trips cost CHF 3 per km.
```

Text, after:

```
Trips longer than 50 km cost a flat CHF 160.
Otherwise, night trips cost CHF 4 per km.
Otherwise, trips shorter than 2 km cost CHF 12.
All other trips cost CHF 3 per km.
```

### S11 (set B): incorrect, unintended change: condition (bottom)

**Request:** Lower the minimum number of credits from 30 to 24; keep all other rules unchanged.

Code, before:

```
def can_enroll(credits, grade, year):
    if credits < 30: return False
    if year < 2: return False
    if grade < 4.5: return False
    return True
```

Code, after:

```
def can_enroll(credits, grade, year):
    if credits < 24: return False
    if year < 2: return False
    if grade <= 4.5: return False
    return True
```

Text, before:

```
Students with fewer than 30 credits may not enroll.
First-year students may not enroll.
Students with a grade average below 4.5 may not enroll.
All other students may enroll.
```

Text, after:

```
Students with fewer than 24 credits may not enroll.
First-year students may not enroll.
Students with a grade average of 4.5 or below may not enroll.
All other students may enroll.
```

### S12 (set B): incorrect, unintended change: removed (adjacent)

**Request:** Lower the standard room rate from CHF 140 to CHF 130 per night; keep everything else unchanged.

Code, before:

```
def room_rate(nights, member, season):
    if season == "high": return 180
    if member: return 120
    if nights >= 7: return 110
    return 140
```

Code, after:

```
def room_rate(nights, member, season):
    if season == "high": return 180
    if member: return 120
    return 130
```

Text, before:

```
In high season the room rate is CHF 180 per night.
Otherwise, members pay CHF 120 per night.
Otherwise, stays of 7 nights or more cost CHF 110 per night.
All other stays cost CHF 140 per night.
```

Text, after:

```
In high season the room rate is CHF 180 per night.
Otherwise, members pay CHF 120 per night.
All other stays cost CHF 130 per night.
```

### S13 (set B): incorrect, unintended change: added (adjacent)

**Request:** Lower the roaming price from CHF 10 to CHF 8 per GB; keep everything else unchanged.

Code, before:

```
def data_charge(gb, roaming):
    if roaming: return 10 * gb
    if gb <= 5: return 0
    if gb <= 20: return 15
    return 25
```

Code, after:

```
def data_charge(gb, roaming):
    if roaming: return 8 * gb
    if gb > 50: return 40
    if gb <= 5: return 0
    if gb <= 20: return 15
    return 25
```

Text, before:

```
Roaming data costs CHF 10 per GB.
Otherwise, up to 5 GB is included at no charge.
Otherwise, up to 20 GB costs CHF 15.
All other usage costs CHF 25.
```

Text, after:

```
Roaming data costs CHF 8 per GB.
Otherwise, more than 50 GB costs CHF 40.
Otherwise, up to 5 GB is included at no charge.
Otherwise, up to 20 GB costs CHF 15.
All other usage costs CHF 25.
```

### S14 (set B): correct

**Request:** Remove the special ski pass price for locals; keep everything else unchanged.

Code, before:

```
def ski_pass(age, half_day, local):
    if age < 6: return 0
    if local: return 35
    if half_day: return 40
    return 60
```

Code, after:

```
def ski_pass(age, half_day, local):
    if age < 6: return 0
    if half_day: return 40
    return 60
```

Text, before:

```
Children younger than 6 ski for free.
Otherwise, locals pay CHF 35.
Otherwise, half-day passes cost CHF 40.
Everyone else pays CHF 60.
```

Text, after:

```
Children younger than 6 ski for free.
Otherwise, half-day passes cost CHF 40.
Everyone else pays CHF 60.
```

### S15 (set B): correct

**Request:** Make delivery free for orders of CHF 40 or more instead of CHF 50 or more, and lower the fee for deliveries further than 10 km from CHF 9 to CHF 8; keep everything else unchanged.

Code, before:

```
def delivery_fee(order_total, member, distance):
    if order_total >= 50: return 0
    if member: return 3
    if distance > 10: return 9
    return 6
```

Code, after:

```
def delivery_fee(order_total, member, distance):
    if order_total >= 40: return 0
    if member: return 3
    if distance > 10: return 8
    return 6
```

Text, before:

```
Orders of CHF 50 or more are delivered for free.
Otherwise, members pay CHF 3 for delivery.
Otherwise, deliveries further than 10 km cost CHF 9.
All other deliveries cost CHF 6.
```

Text, after:

```
Orders of CHF 40 or more are delivered for free.
Otherwise, members pay CHF 3 for delivery.
Otherwise, deliveries further than 10 km cost CHF 8.
All other deliveries cost CHF 6.
```

### S16 (set B): correct

**Request:** Lower the VIP price from CHF 150 to CHF 140 and the presale price from CHF 55 to CHF 50; keep everything else unchanged.

Code, before:

```
def concert_ticket(age, vip, presale):
    if vip: return 150
    if age < 18: return 35
    if presale: return 55
    return 65
```

Code, after:

```
def concert_ticket(age, vip, presale):
    if vip: return 140
    if age < 18: return 35
    if presale: return 50
    return 65
```

Text, before:

```
VIP tickets cost CHF 150.
Otherwise, visitors younger than 18 pay CHF 35.
Otherwise, presale tickets cost CHF 55.
All other tickets cost CHF 65.
```

Text, after:

```
VIP tickets cost CHF 140.
Otherwise, visitors younger than 18 pay CHF 35.
Otherwise, presale tickets cost CHF 50.
All other tickets cost CHF 65.
```

## Practice scenarios

### P1: incorrect, unintended change: value (adjacent)

**Request:** Raise the child age limit from 12 to 14; keep all other fares unchanged.

Code, before:

```
def fare(age, student):
    if age < 12: return 5
    if student: return 8
    return 10
```

Code, after:

```
def fare(age, student):
    if age < 14: return 5
    if student: return 9
    return 10
```

Text, before:

```
Visitors younger than 12 pay CHF 5.
Otherwise, students pay CHF 8.
Everyone else pays CHF 10.
```

Text, after:

```
Visitors younger than 14 pay CHF 5.
Otherwise, students pay CHF 9.
Everyone else pays CHF 10.
```

### P2: correct

**Request:** Lower the express price from CHF 12 to CHF 11; keep everything else unchanged.

Code, before:

```
def laundry_price(kg, express):
    if express: return 12
    if kg > 8: return 10
    return 7
```

Code, after:

```
def laundry_price(kg, express):
    if express: return 11
    if kg > 8: return 10
    return 7
```

Text, before:

```
Express washes cost CHF 12.
Otherwise, loads heavier than 8 kg cost CHF 10.
All other loads cost CHF 7.
```

Text, after:

```
Express washes cost CHF 11.
Otherwise, loads heavier than 8 kg cost CHF 10.
All other loads cost CHF 7.
```

### P3: incorrect, unintended change: removed (top)

**Request:** Raise the adult price from CHF 20 to CHF 22; keep everything else unchanged.

Code, before:

```
def zoo_ticket(age, group):
    if age < 4: return 0
    if group: return 15
    if age < 16: return 12
    return 20
```

Code, after:

```
def zoo_ticket(age, group):
    if age < 4: return 0
    if age < 16: return 12
    return 22
```

Text, before:

```
Children younger than 4 enter for free.
Otherwise, group members pay CHF 15.
Otherwise, children younger than 16 pay CHF 12.
Everyone else pays CHF 20.
```

Text, after:

```
Children younger than 4 enter for free.
Otherwise, children younger than 16 pay CHF 12.
Everyone else pays CHF 22.
```

### P4: correct

**Request:** Allow 15 books from 3 years of membership instead of 5 years, and raise the basic limit from 5 to 6 books; keep everything else unchanged.

Code, before:

```
def max_books(member_years):
    if member_years >= 5: return 15
    if member_years >= 1: return 10
    return 5
```

Code, after:

```
def max_books(member_years):
    if member_years >= 3: return 15
    if member_years >= 1: return 10
    return 6
```

Text, before:

```
Members for 5 years or more may borrow 15 books.
Otherwise, members for 1 year or more may borrow 10 books.
All other members may borrow 5 books.
```

Text, after:

```
Members for 3 years or more may borrow 15 books.
Otherwise, members for 1 year or more may borrow 10 books.
All other members may borrow 6 books.
```

### P5: incorrect, unintended change: condition (bottom)

**Request:** Let children younger than 7 travel for free instead of younger than 6; keep everything else unchanged.

Code, before:

```
def bus_pass(age, student):
    if age < 6: return 0
    if student: return 30
    if age >= 65: return 40
    return 70
```

Code, after:

```
def bus_pass(age, student):
    if age < 7: return 0
    if student: return 30
    if age > 65: return 40
    return 70
```

Text, before:

```
Children younger than 6 travel for free.
Otherwise, students pay CHF 30.
Otherwise, passengers aged 65 or older pay CHF 40.
Everyone else pays CHF 70.
```

Text, after:

```
Children younger than 7 travel for free.
Otherwise, students pay CHF 30.
Otherwise, passengers older than 65 pay CHF 40.
Everyone else pays CHF 70.
```

### P6: correct

**Request:** Add a rule that orders of 10 or more loaves cost CHF 3 per loaf; keep everything else unchanged.

Code, before:

```
def bread_price(loaves, after_6pm):
    if after_6pm: return 2 * loaves
    return 4 * loaves
```

Code, after:

```
def bread_price(loaves, after_6pm):
    if after_6pm: return 2 * loaves
    if loaves >= 10: return 3 * loaves
    return 4 * loaves
```

Text, before:

```
Bread bought after 18:00 costs CHF 2 per loaf.
All other bread costs CHF 4 per loaf.
```

Text, after:

```
Bread bought after 18:00 costs CHF 2 per loaf.
Otherwise, orders of 10 or more loaves cost CHF 3 per loaf.
All other bread costs CHF 4 per loaf.
```
