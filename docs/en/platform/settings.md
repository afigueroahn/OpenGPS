# Settings

The platform's settings are in “Administration”, in the “System” group, and then in “Settings”. What you save is used right away. “Reset” takes the general settings, or, separately, the passwords, back to their defaults.

The mail server and the other notification channels are not here: they have their own screen, “Notification channels”.

## The platform

- **Platform name:** it shows on the web, the app, emails, notifications and the passkeys created from now on. By default it is the one in the `APP_NAME` variable, `OpenGPS`.

## Sign-up and new accounts

| Setting | Default | What it does |
| --- | --- | --- |
| Open sign-up | On | Anyone can create an account. Off, only someone who received an invitation can sign up. |
| New accounts' quotas | No limit | How many vehicles and users each account created from now on can have. Existing ones do not change. |
| New accounts' modules | None | The modules each account starts with. They are then changed account by account, in [Accounts](./accounts.md). |

## Language

- **Default language,** Spanish by default: the language of whoever has not chosen theirs yet, and of the emails and notifications that go to addresses typed by hand and of the platform's own.

## Map and addresses

| Setting | Default | What it does |
| --- | --- | --- |
| Map style | OpenFreeMap | The address of the map style the web and the apps use. |
| Address service | OpenStreetMap's public one | Turns coordinates into an approximate address. Another service must be Nominatim-compatible and end in `/reverse`. Empty turns it off. |
| Identification to the service | Automatic | How the platform introduces itself when asking for addresses: by default, its name and address. OpenStreetMap's public service asks it to say who it is. |
| Wait between requests | 1100 ms | OpenStreetMap's public service allows one request per second. |
| Routing service | OSRM's public one | Traces the [simulator's](../install/after.md#test-without-devices) routes along streets. Another service must speak the OSRM API. Empty turns it off, and routes are traced with straight lines. |

## Devices and data

| Setting | Default | What it does |
| --- | --- | --- |
| Time for the first report | 60 minutes | What a newly added GPS has to send its first report. If it does not arrive, its identifier is freed. |
| GPS devices waiting for their first report | 20 | How many an account can have at once. |
| Position history | No limit | Days of trips kept; with a limit, at least 30. What goes past the limit is deleted in every account and cannot be recovered, which is why shortening it asks for confirmation. |
| Device receiver's memory | 14 days | What the receiver keeps of its own copies of positions. It does not affect the history. |
| Maximum file size | 8 MB | For what users upload, such as an incident's evidence. Up to 50 MB. |

## Operations alerts

| Setting | Default | What it does |
| --- | --- | --- |
| Alert email | None | Gets the platform's problems, such as an almost full disk or a failing backup, while there are no system notifications. |
| Disk alert | 70% | The share of disk used from which it alerts. |
| Alert emails per hour | 40 | The cap on alert emails a single account can generate in one hour. It protects mailboxes from a badly tuned alert. |

## Legal details

The owner, their country and a contact email show in the terms of use and the privacy policy. The email also shows on the help page, `/support`, which opens without an account: it is where people will write to you for support. By default they are empty, and the texts name them in general terms. The country defines the law that applies to the terms.

## Mobile apps

The links to the app in the App Store and Google Play. Their buttons show when signing in and creating an account; without a link, they say “Coming soon”. By default, Google Play leads to the official app, and the App Store is empty.

## Passwords

| Setting | Default | What it does |
| --- | --- | --- |
| Minimum length | 8 characters | Between 6 and 64. |
| What it must include | Nothing else | A number, a symbol, a lowercase or an uppercase letter. The sign-up page tells each person what is missing. |

It applies to passwords created or changed from now on: existing ones keep working.
