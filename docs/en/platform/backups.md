# Storage, backups and updates

Three screens look after the installation: external storage, backups and updates. They are in “Administration”, in the “System” group.

## External storage

A space outside the server, S3-compatible, where the platform keeps files. Today backups use it: if the server is lost, the backups are still there. It is worth having before opening the platform to the public.

- **Provider:** Amazon S3, Cloudflare R2, DigitalOcean Spaces, Hetzner, Google Cloud Storage and many more. If yours is not listed, choose “Any other S3-compatible service”.
- **Access key and secret key.** The secret is stored encrypted.
- **Bucket:** it has to exist already, and the key needs permission to read, write and delete in it.
- **Region**, which can stay empty if the provider does not use regions, and **service address**, the S3 service's with `https`, not its panel's. With Amazon it can stay empty.
- **Folder:** inside the bucket, where the platform keeps its things.
- **Extra arguments**, optional: rclone moves the files, and here go the arguments passed to it, one per line.

“Test the connection” writes, reads and deletes a test file with what is entered. “Reset” turns storage off and deletes its details, without touching what is already stored there.

## Backups

Each backup has the platform's database, the device receiver's and the files users upload.

- **Make backups on their own:** on by default.
- **Frequency:** a schedule as a cron expression, in UTC. By default, a daily backup at 00:00 UTC. The screen shows the next ones in your time.
- **Retention:** how long scheduled backups are kept, from 3 to 90 days; 7 by default. Backups made on request are never deleted on their own.
- **Also send to external storage,** if it is set up.

The list shows each backup with its kind (scheduled, on request, before restoring, before updating or found in storage) and where it is: on the server, in external storage or both. Each one can be downloaded, restored or deleted. “Back up now” makes one right away, and “Search storage” brings into the list the bucket's backups that do not show, such as another server's.

How to restore, from here or by hand, is in [Backups and restoring](../install/backups.md).

## Updates

The screen shows the installed version, the latest published one and the notes of its changes. The platform checks on its own the releases of the repository in the `UPDATE_REPOSITORY` variable (see [The variables](../install/variables.md)), and “Check now” checks right away. If GitHub does not answer, it tries again on its own.

When there is a new version:

- with Docker Compose, “Update to X.Y.Z” installs it from here;
- with Dokploy or Coolify, it is installed by deploying again;
- if the platform was built from the code, it is updated with `git pull` and building again.

The steps, and what the platform does if the new version does not start, are in [Updating](../install/update.md).
