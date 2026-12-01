# Maintenance

This module handles the fleet's maintenance: it alerts when each vehicle is due for a service and when a document expires, and keeps work orders with their cost.

Whoever operates the platform turns it on for your account. With the module on, the list adds “Maintenance”, which opens its page with four tabs: Pending, Work orders, Plans and Catalogs. Everyone in the account sees it; the owner, administrators, operators and custom roles that can manage vehicles change what is in it.

## Plans

A service plan says how often a job is due, by kilometers, engine hours or days: whichever comes first. Leave empty what does not apply.

Tap “New plan”. You can start from a template and adjust it to your fleet:

| Template | Every | Alerts before |
| --- | --- | --- |
| Oil and filter change | 5,000 km, 250 h or 180 days | 500 km, 25 h or 15 days |
| Tire rotation | 10,000 km | 1,000 km |
| Air filter | 15,000 km, 500 h or 365 days | 1,000 km, 50 h or 30 days |
| Brake inspection | 20,000 km or 365 days | 1,500 km or 30 days |
| Major service | 40,000 km, 1,000 h or 730 days | 2,000 km, 50 h or 30 days |

Choose which vehicles it applies to. A vehicle that joins the plan is counted from today, with the odometer it has. If its last service was earlier, correct it in “Pending”.

Kilometers and hours come from each vehicle's odometer and engine hours. If the account has [Diagnostics](./diagnostics.md), that is where they are adjusted to what the dashboard shows.

## Pending

- **Scheduled services:** what each vehicle has left until its next service, most urgent first. Each one says when the last one was, and when the next one is due: at what kilometers, at what hours or on what date. A service is up to date, coming up (already within its alert) or overdue.
- **Expirations:** the insurance, the technical inspection, the registration, the driver's license, permits and anything else that expires. “Add” records one with its date and how many days before to alert. If the account has [Fleet](./fleet.md), the fleet documents that have an expiry date show here too.

When a service gets within its alert or is overdue, and when a document is about to expire or has expired, an alert shows among [the events](../using/alerts.md), once for each one. If the service is then done or the document renewed, the count starts over. It reaches people outside the platform with [a notification](../using/notifications.md).

## Work orders

A work order records a preventive service or a repair. Tap “New work order” and fill in:

- the job, the type (preventive or corrective) and the scheduled service it fulfills, if it is one;
- the workshop, and the opening and completion dates;
- the odometer and engine hours when it was done;
- the parts and materials, with their quantity and cost, and the labor.

The order adds up the total. It goes through open, in progress and completed, or cancelled. When you save it as completed, its scheduled service count starts over from that date and that odometer. You can attach the invoice or photos of the job (JPG, PNG, WebP or PDF).

## Catalogs

- **Workshops and suppliers:** where the jobs are done and who the parts are bought from, with their contact.
- **Parts:** what is used in the orders, with its code, its unit and its reference cost. If you record the stock, it goes down on its own when an order that uses that part is completed.

In “Notifications” you choose the currency for costs that each order suggests.
