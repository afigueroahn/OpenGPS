# System notifications

System notifications tell whoever runs the platform what happens to it: a failing backup, a disk filling up or a channel that stops delivering. They are in “Administration”, “System” group, “System notifications”.

As long as there are none, a failing backup, a filling disk, positions that stop arriving and a failing channel go to the alert email in [Settings](./settings.md#operations-alerts). Once system notifications exist, they take over.

## Create a notification

Each notification is a destination and the things it wants to hear about:

1. **Name:** to recognize it, such as “On-call by email”.
2. **Channel:** email, text message or custom, from [the notification channels](./channels.md).
3. **Where to:** an email or a phone. In custom it is optional, and it fills the variables about whoever gets the notice.
4. **What it is about:**

| Thing | When it notifies |
| --- | --- |
| A backup finished well | When each backup finishes well. |
| A backup failed | When a backup could not be made, or could not be uploaded to external storage. |
| A restore finished | When the platform comes back after restoring a backup. |
| The server's disk is filling up | When the disk goes over the disk alert in Settings, 70% by default. At most once a day. |
| GPS positions stopped arriving | When reading positions has been failing for 10 minutes: vehicles stop moving on every map. It notifies once, and again only after it recovers. |
| A notification channel is failing | When a channel fails 3 times in an hour delivering the accounts' messages. At most once a day per channel. |
| A new account was created | Each time someone creates an account. |

A platform can have up to 20 system notifications. Each one is turned on or off, shows how its last message went, and “Test” sends a test one.
