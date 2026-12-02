# Notification channels

Channels are the ways the platform sends notices: email, text messages through Twilio, a system of your own (custom) and the app. They are connected once, in “Administration”, “System” group, “Notification channels”, and every account uses them in [its notifications](../using/notifications.md), as does the platform in [system notifications](./system-notifications.md).

Each channel is turned on or off. Off, accounts cannot use it. Keys are stored encrypted and are not shown again: leave them empty to keep the ones already saved. “Send test” sends a message to the destination you enter.

## Email

Email carries account confirmations, invitations, password changes, alerts and reports. As long as it has no server, the platform sends no email.

- **Server and port:** your email provider gives them. The usual one is port 587 with STARTTLS.
- **Encryption:** STARTTLS, SSL or none.
- **User and password.**
- **Sender:** who shows as the author, such as `OpenGPS <no-reply@your-domain.com>`. The domain has to be authorized at your provider, and it should have SPF and DKIM, or messages land in spam.

“Reset” stops using the server and deletes its details and its password.

Each account's cap on alert emails is in [Settings](./settings.md#operations-alerts).

### Email templates

You can change the words of each email the platform writes, in each language: the subject, the heading, the text and the button. What you do not change goes out as it comes. The variables, such as the platform's name or the inviter's, are filled in by the platform when sending, and the preview shows how it looks. “Back to the original” restores the default text.

The templates are: email confirmation, password change, password changed, existing account, invitation to an account, panic button, unattended panic button, scheduled report and test email.

## Text messages through Twilio

- **Account:** Twilio's “Account SID”, and its key.
- **Sender:** the Twilio number that sends, with its country code, or the identifier of a messaging service, which starts with MG.
- **Monthly cap per account:** how many text messages each account can send per month. 500 by default; empty means no cap. What goes over the cap is not sent and stays in the account's log.

## Custom

It calls another system, such as an SMS or WhatsApp gateway. You write the method, the address, the headers and the body, with variables each notice fills in:

| Variable | What it holds |
| --- | --- |
| `type` | What happened, as data: `speeding`, `sos`, `backup_failed`, `test` |
| `event` | What happened, in words: “Speeding” |
| `title`, `body`, `message` | The first line, the detail, and both on a single line for a text message or a chat |
| `vehicle`, `time`, `latitude`, `longitude`, `speed` | The vehicle, when it happened (ISO 8601), where and how fast |
| `link`, `app` | The link to the platform and its name |
| `name`, `email`, `phone`, `phone_digits`, `language` | About whoever gets the notice: their name, their email, their phone with country code or digits only, and their language |

- If you use any variable about whoever gets the notice, one message is sent per person in the notification; if not, a single one for everyone.
- The variables go in the address's path or parameters, not in the server. They also work in header values.
- With no body, all the variables are sent as JSON.

## Push

Notifications in the mobile app. The channel comes turned on and there is nothing to connect: the platform hands each notice to Expo's notification service, which passes it to Apple or Google, and they to the phone.

- It reaches each phone where the person signed in to the app and allowed notifications. If they signed in on two phones, it reaches both.
- A notice for a group goes out together: a single message per language with all its phones, in sends of up to 100 phones. Each phone has its own line in the log and its own retries.
- Signing out in the app, or being signed out from elsewhere, stops that phone from receiving.
- If Apple or Google say the app is no longer on a phone, the platform forgets it on its own.
- The message carries the vehicle and what happened. Expo, Apple and Google see it when they deliver it.
- This channel is not tested from here: it is tested from an account's notification, with "Test".

## What was sent

The platform's latest messages, where each one went and how it ended, are in [Logs and metrics](./simulator.md#logs-and-metrics). Each account's are in its notifications' log.
