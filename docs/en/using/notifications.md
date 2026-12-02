# Notifications

[Alerts](./alerts.md) and [geofences](./geofences.md) let you know in the platform. For a message to also arrive outside it, by email, by text message or to another system, the account creates notifications. As long as there are none, nobody gets messages.

Notifications are in “Administration”, in your account's menu, and then in “Notifications”. The account's owner, administrators and custom roles given that permission manage them.

## Create a notification

If there are none yet, “Email everyone about every alert” creates one ready to go. Otherwise, tap “New notification”:

1. **Name:** to recognize it, such as “Email to the fleet manager”.
2. **Channel:**
   - **Email:** to each person's email.
   - **Twilio:** a text message to the phone each person has in their profile.
   - **Custom:** to another system connected to the platform.
   - **Push:** to each phone where the person signed in to the [mobile app](../apps/mobile-app.md) and allowed notifications.
3. **Who:** everyone in the account, certain roles or certain people. With email and text messages, also addresses typed by hand, one per line, up to 20. Those addresses get everything the notification covers, and only someone who sees the whole account can change them.
4. **What:** every alert, only certain types, or only what certain alerts raise.
5. **Which vehicles:** all, certain groups or certain vehicles.
6. Tap “Save”.

An account can have up to 50 notifications. Each one's switch turns it off without deleting it.

## What arrives

- Only alerts, not notes: entering a restricted zone arrives; entering a transit zone does not.
- Each person gets only what concerns vehicles they can see.
- If two notifications reach the same person through the same channel, they are told only once.
- The message says the vehicle, what happened and when, in each person's language. The time is in the time zone of whoever created the notification.

## Test it and see what was sent

- “Test” sends a test message to everyone the notification names, and shows how each one went.
- The “Delivery log” shows the latest messages: where each one went and how it ended. What does not go out is retried several times, waiting longer each time.

## Send a message

To tell people something that does not come from an alert, such as “Truck 3 is out of use tomorrow” or “Drivers' meeting at 8”, write a message and send it right away. It is in “Administration” and then in “Messages”. The account's owner, administrators and custom roles given that permission send them. The mobile app does not send messages.

1. **Title and text:** up to 120 and 500 characters, what fits in a push notification. They go out as you write them, untranslated; what the platform adds, such as the email's button, is in each person's language.
2. **Channels:** one or more of those connected. Each channel reaches whoever can receive it there: their email, the phone in their profile, the phones where they signed in to the mobile app or the system of the Custom channel. By text message, the title and the text go together and are cut at 320 characters.
3. **Who:** everyone in the account, certain roles or certain people. Only people of the account with a confirmed email who are not disabled; no addresses are typed by hand.
4. Tap “Send”.

Before sending, the platform checks every channel chosen. If one is off, has nobody to reach or would go over its limit, nothing goes out, and the error says which channel and why.

The platform does not keep the message. Once sent, “Messages” shows how each delivery went, like “Test”; afterwards, each delivery is in the “Delivery log”, and the account's activity records who sent it, the title, the channels and to how many recipients.

## The channels

Whoever operates the platform connects the channels once, in “Notification channels”, and every account uses them. If a channel is off, the notification says so and sends nothing until it is turned back on or you choose another one.

To protect the service, each account has limits that whoever operates the platform sets. By default they are:

- **Email:** 40 emails per hour.
- **Text messages:** 500 per month. The notification shows how many have gone out this month.

When a limit is reached, that channel's messages stop going out until the hour passes or the next month starts.
