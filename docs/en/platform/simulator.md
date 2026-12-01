# The simulator and the logs

The simulator is for testing the platform without having devices, and “Logs and metrics” shows how it is doing and what was done from the console. Both are in “Administration”, in the “System” group.

## The simulator

Each simulated device connects to the receiver just like a real GPS and drives along a route. For now it speaks Teltonika and SinoTrack / MiCODUS.

1. **Create a route,** in the “Routes” tab: search for an address or tap the map to mark where it goes, at least two points. The path follows the streets, at each one's speed, with the routing service in [Settings](./settings.md#map-and-addresses), or goes in straight lines.
2. **Create the simulated device,** in “Simulated devices”:
   - a name, the brand and its identifier, which “Generate” creates for you;
   - where it connects: by default, this platform's address and the brand's port;
   - how many seconds between reports (1 to 3600), the route and the speed (5 to 200 km/h);
   - what it does at the end of the route: go around again, come back the way it came or stay parked, and how long it idles and stays off at the end. With 180 seconds off or more, each lap becomes a trip with its stop.
3. **Add it to an account** with [“Add GPS”](../getting-started/first-gps.md), with the same identifier and the same brand.
4. **Start it** and watch it move on the map.

### What happens on the way

In “Route options” you add what happens to the vehicle on the way out, at a kilometer of the route, to test how the platform responds: stops, fuel fill-ups and drains, speeding, the engine start disabled, towing, device alarms (panic, power cut, towing, jammer, hard acceleration, hard braking and sharp turns), a signal loss, a driver change or fault codes.

There are ready-made scenarios: a trip with stops, a theft (power cut, towing and jammer), fuel fill-up and theft, speeding and signal loss. What the chosen brand does not carry is left out.

## Logs and metrics

- **The platform's figures right now,** as in [Accounts](./accounts.md#the-summary).
- **The administration's activity:** who did what from the console, like [an account's activity](../account/activity.md).
- **The platform's deliveries:** the latest messages of system notifications and channel tests, where each one went and how it ended.
