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

| Permission | What it allows | Operator |
| --- | --- | --- |
| Vehicles | Add, edit and delete vehicles, GPS devices and groups. | Yes |
| Geofences | Create, edit and delete geofences. | Yes |
| Alerts | Create, edit and delete alerts. | Yes |
| Sharing | Share a vehicle's location with a link. | Yes |
| Commands | Lock and unlock the engine, and turn on recovery mode. | No |
| Incidents | Handle and close incidents. | Yes |
| Drivers | Manage drivers and assign them to vehicles. | Yes |
| Reports | Schedule reports that are sent by email. | Yes |
| Users | Invite users and change their permissions. | No |
| Activity | View the activity log. | No |
| Notifications | Decide who is notified, about what and through which channel. | No |
| Integrations | Create API keys, webhooks, automations and sensors, and import data. | No |
| Messages | Send messages to everyone, to roles or to people in the account. | No |

The administrator has them all. Module permissions only work if the account has that module.

## Custom roles

If no role fits, create one: tap “New role”, give it a name, such as “Supervisor”, check what it allows and tap “Create role”. A custom role sees the vehicles in its scope and adds only the permissions you check; with none, it only sees.

A custom role can be edited or deleted. When it is deleted, whoever had it, and the pending invitations with it, become Viewers.
