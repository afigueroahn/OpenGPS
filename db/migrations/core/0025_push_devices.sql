-- The phones that receive push notifications (ADR-0036): each one's Expo push
-- token, tied to the session it signed in with. Signing out, a session that
-- is ended from elsewhere and deleting the person take the phone away.
-- The token is never returned by the API: whoever has it can send to the phone.
CREATE TABLE gps.push_devices (
  token      text PRIMARY KEY,
  user_id    text NOT NULL REFERENCES auth."user" (id) ON DELETE CASCADE,
  session_id text NOT NULL REFERENCES auth.session (id) ON DELETE CASCADE,
  platform   text NOT NULL CHECK (platform IN ('ios', 'android')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX push_devices_user_idx ON gps.push_devices (user_id);
CREATE INDEX push_devices_session_idx ON gps.push_devices (session_id);

-- What Expo answered when it took a message: the ticket whose receipt says,
-- minutes later, whether Apple or Google delivered it. A receipt saying the
-- phone is gone takes its token away. Tickets older than a day are dropped.
CREATE TABLE gps.push_tickets (
  id         text PRIMARY KEY,
  token      text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX push_tickets_created_idx ON gps.push_tickets (created_at);
