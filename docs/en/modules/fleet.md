# Fleet

This module handles the administration of each vehicle: its profile and documents, whether it is available or in the workshop, who it is assigned to, what is spent on it and how much it is used.

Whoever operates the platform turns it on for your account. With the module on, the list adds “Fleet”, which opens its page with four tabs: Vehicles, Usage, Expenses and Groups. Everyone in the account sees it; the owner, administrators, operators and custom roles that can manage vehicles change what is in it.

## Vehicles

At the top, a few tiles count how many vehicles are active, on route, available, in the workshop and out of service, and how many documents expire in the next 30 days. Below is the list, which you can search by name, plate, brand or person, and filter by availability, standing and group.

Tap a vehicle to open its profile:

- **Profile:** the brand, model, year, color, type, serial number (VIN) and odometer. The name, the plate and the group are changed from the map.
- **Status:**
  - its **availability**: available, in the workshop or out of service, with a reason. “On route” is not chosen: an available vehicle is on route while it moves;
  - its **standing**: active, suspended or retired. A suspended or retired vehicle keeps reporting if its GPS is connected: this only records its standing.

  Each change is recorded, with who made it.
- **Assigned to:** who the vehicle is assigned to, and between which dates. If the account has [Driver](./drivers.md), this shows who drove it and when, and the driver is changed from the map.
- **Documents:** photos or PDFs of the registration, the insurance, the technical inspection, permits, invoices and others, up to 40 per vehicle, each with its expiry date if it has one. The one you upload as “Vehicle photo” becomes its profile photo.
- **Useful life:** with the purchase date and price and the years of useful life, it works out its straight-line depreciation, its book value, what was spent, the total cost and, if the odometer is known, the cost per kilometer.

If the account also has [Maintenance](./maintenance.md), documents with an expiry date alert 30 days before and when they expire.

## Usage

How much each vehicle worked in a period (this month, last month, this year or other dates): the distance, the trips, the time on trips and idling, and the days with and without use. The ones that went unused four out of five days or more are shown in red.

## Expenses

What was paid for each vehicle in a period: the total in each currency, by category, and the list of expenses.

With “Add expense” you record tolls, fines, insurance, taxes and registration, parking and the rest, with the amount, the currency and a note. If the account has [Fuel](./fuel.md) or [Maintenance](./maintenance.md), their fill-ups and work orders come in here on their own.

## Groups

The group tree sorts the fleet into branches, zones, routes or whatever works for you. A group can hang from another: for example, “North zone”, with “San Pedro Sula” and “La Ceiba” under it.

Whoever has permission on a group also sees the ones that hang from it, and a group's alerts, geofences and reports include them. “New group” creates one; to rename or delete it, use “Groups” on the map.
