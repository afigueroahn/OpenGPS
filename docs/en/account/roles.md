# Roles and permissions

A person's role says what they can do in the account. Every role sees the vehicles in its scope; each permission adds something it can do with them.

They are managed in “Administration”, in your account's menu, and then in “Roles and permissions”. The account's owner, administrators and custom roles given the permission to invite users manage them.

## The roles every account has

| Role | What it can do |
| --- | --- |
| Owner | Created the account; has every permission. |
| Administrator | Everything, including inviting users. Always sees every vehicle. |
| Operator | Sees and manages vehicles, GPS devices and geofences: also alerts, sharing links, incidents, drivers and scheduled reports. |
| Viewer | Only sees the map and the vehicles. |

## The permissions

| Permission | What it allows | Administrator | Operator |
| --- | --- | --- | --- |
| Vehicles | Add, edit and delete vehicles, GPS devices and groups. | Yes | Yes |
| Geofences | Create, edit and delete geofences. | Yes | Yes |
| Alerts | Create, edit and delete alerts. | Yes | Yes |
| Sharing | Share a vehicle's location with a link. | Yes | Yes |
| Commands | Lock and unlock the engine, and turn on recovery mode. | Yes | No |
| Incidents | Handle and close incidents. | Yes | Yes |
| Drivers | Manage drivers and assign them to vehicles. | Yes | Yes |
| Reports | Schedule reports that are sent by email. | Yes | Yes |
| Users | Invite users and change their permissions. | Yes | No |
| Activity | View the activity log. | Yes | No |
| Notifications | Decide who is notified, about what and through which channel. | Yes | No |
| Integrations | Create API keys, webhooks, automations and sensors, and import data. | Yes | No |

Module permissions only work if the account has that module.

## Custom roles

If no role fits, create one: tap “New role”, give it a name, such as “Supervisor”, check what it allows and tap “Create role”. A custom role sees the vehicles in its scope and adds only the permissions you check; with none, it only sees.

A custom role can be edited or deleted. When it is deleted, whoever had it, and the pending invitations with it, become Viewers.
