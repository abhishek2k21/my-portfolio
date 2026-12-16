---
title: "Volumes"
slug: volumes
section: docker
description: "A container's writable layer does not keep data. A named volume and a bind mount keep data apart from that layer."
tags: ["docker", "volume", "bind-mount"]
code: none
template: concept
---

## Why it matters

Leave a database in the container's writable layer and `docker rm` deletes the tables, and the next container starts empty. An interviewer asks how a named volume differs from a bind mount, and why changing the Postgres password env does not change the password. Where you'll see this in a real job is data on a volume, schema from a migration, and a secret from the environment. An empty `Mounts` list from `docker inspect` means the data is about to die. This chapter is that storage.

## Definition

A volume is storage outside the container. The English term is volume. The container's writable layer leaves with the container. `docker rm` deletes that layer. A named volume is a disk area Docker manages. You give it a name, such as `pgdata`, and you join it to a path inside the container, such as `/var/lib/postgresql/data`. The volume can remain after the container is deleted. A new container with the same name sees the same data.

A tiny example: `docker run -v pgdata:/var/lib/postgresql/data postgres:16`. The left side is the volume name. The right side is the container's data directory. This is not an image layer. This is runtime storage.

## How it works

### Why the layer is not the data

If you create a table inside a Postgres container and attach no volume, the table lives in the writable layer. After `docker rm` the table is gone. The next container starts with an empty data directory. Before a backup, confirm the data is on a volume. The `Mounts` array from `docker inspect` holds type, source, destination, and name. An empty list means there is no volume. Inspect first, then rm. `--rm` removes the layer on exit. Do not put `--rm` on a database.

A file `COPY`'d into the image is not a volume. It comes back in every new container, because it is part of a layer. A change inside the container stays in that container's layer. A mount hides that path. The image file under the mount shows up when the volume is empty and the image copies into it. Postgres surprises people here: the first start fills the data directory on the volume. A later start sees the old files, not a fresh copy from the image.

An anonymous volume appears when you write `-v /var/lib/postgresql/data` with no name. Docker assigns a hash name. You forget it and the disk fills up. `docker volume ls` shows it. Prune only after you have looked at the list. A wrong prune deletes a database.

### A named volume and Postgres init

`docker volume create pgdata` creates a volume on disk. `docker run -v pgdata:/var/lib/postgresql/data` joins the data directory to that volume. On the first start the database files are initialized into the volume. After you remove the container, the same `-v` brings those files back. The left side is the volume name. The right side is the container path. Reversing them puts the data in the wrong place.

`POSTGRES_PASSWORD` comes from the environment, not from the image. The sample value is `demo`. A real password is not committed to git. The official image runs init when the data directory is empty and creates the user from that env. If the volume already holds files, init is skipped. You change the password env and expect a new password. It did not change, because the old data is still in the volume. Alter the password with SQL, or remove the volume and init empty. An empty init deletes the demo data. This is not a Docker bug. It is the image's entrypoint rule.

A Postgres major version often cannot read an older data directory directly. `latest` can pull a new major tomorrow and reject the old volume. Pin the tag. The sample is `postgres:16`. The data format has to match the image version. `docker volume rm pgdata` works only when no container is using it. Remove the container first, then the volume, if you truly mean to delete the data.

### Bind, tmpfs, and Compose

A bind mount sticks a host folder directly onto a container path. `docker run -v "$PWD/demo-notes:/data"` joins the host's `demo-notes` to `/data`. An edit shows up at once. That is useful for source during development. A production container does not have your laptop's `$PWD`. The path can behave differently on Linux and on Docker Desktop. A named volume hides that difference. Both can be written with `-v`. A slash on the left is a bind. A name is a volume. Remember that rule.

`:ro` is fine for config. Do not put `:ro` on a database directory. `tmpfs` lives in memory and disappears on restart, so it is the wrong place for a database.

In a Compose file the service has a `volumes` list, and the bottom of the file declares `volumes: pgdata`. `docker compose down` removes the container. The volume stays until you pass `down -v`. Here `-v` deletes volumes. Down without `-v` first. Pass `-v` only when you want a reset. The Compose file goes into git, the data files do not. A named volume already lives outside git.

| | Named volume | Bind mount |
| --- | --- | --- |
| What it is | A disk area Docker manages, with a name | A host folder, attached directly |
| Syntax | `-v pgdata:/var/lib/postgresql/data` | `-v "$PWD/demo-notes:/data"` |
| When to use | A database or uploads that should outlive the container | Source or config the editor should see during development |
| Speed or memory | Docker handles the path, and it stays outside git | The host's disk and permissions |
| Common pitfall | Expecting a password env to re-init when data is already there | Forgetting the slash on the left and creating a name, or a root owner |

Pick a named volume for a database, because a host path is not the same on every machine and the name can sit in a sentence.

## Example

The password is only `demo`. Do not treat it as a real secret. The volume can remain after the container is deleted. The text below is example output, not a live server.

```yaml db-compose.yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: demo
      POSTGRES_DB: app
    volumes:
      - "pgdata:/var/lib/postgresql/data"
volumes:
  pgdata:
```

A project prefix can sit in front of the name. This is not a company disk path. The text below is example output, not a live server.

```bash volume-ls.sh
docker volume ls
```

The text below is example output, not a live server.

```output
DRIVER    VOLUME NAME
local     pgdata
```

The YAML joins the data directory by name. The list shows that name.

Try it yourself. Why is a slash on the left a bind, and why does `down -v` delete the volume?

:::answer
A slash on the left of `-v` is a host path, so it is a bind. A name is a named volume. `docker compose down` removes the container and keeps the volume. `down -v` deletes the volume too. Use the reset only when the demo data can go.
:::

## Common mistakes

- Leaving a database in the writable layer. `docker rm` or `--rm` deletes the tables.
- Reversing the left of `-v`. A slash is a bind. A name is a volume. The data lands in the wrong place.
- Changing `POSTGRES_PASSWORD` and expecting a new password. Init runs only on an empty data directory.
- Treating an anonymous hash volume as a named volume. The name is forgotten and the disk fills up.
- Treating `docker compose down -v` as a normal stop. `-v` deletes the volume. Down without `-v` first.

## Summary

- **Layer.** The writable layer leaves with the container. Do not keep mutable data there.
- **Named volume.** Docker keeps disk under a name. The data can remain after the container is removed.
- **Init.** Postgres sets the password when the data directory is empty. A filled volume skips init.
- **Bind.** A slash on the left is a host folder. It is useful for source during development. A name is right for a database.
- **down.** Without `-v` the volume stays. `-v` deletes it. The file goes into git, the rows do not.

The next chapter, Networks, covers a user-defined bridge and DNS by name.

## Practice

1. Why is the writable layer not enough for a database?

:::answer
`docker rm` deletes that layer. The next container starts empty. A table that lived in the layer is gone after rm. A `COPY` in the image comes back in the new container, and mutable rows do not. An empty `Mounts` list from `inspect` means there is no volume. Look at Mounts first, then rm. Do not put `--rm` on a database.
:::

2. Why does changing the Postgres password env not change the password?

:::answer
Init runs only on an empty data directory. If the old volume already holds files, the image skips init and the old password stays. Alter the password with SQL, or remove the volume and init empty. An empty init deletes the demo data. The `latest` tag can pull a new major version tomorrow that rejects the old volume. Keep `postgres:16` pinned.
:::

## Interview Q&A

:::qa
What is the difference between a named volume and a bind mount?
---
A named volume is managed by Docker. You give it a name, such as `pgdata`, and join it to a container path. A bind sticks a host folder on directly. A slash on the left of `-v` is a bind. A name is a volume.

A bind is useful for source during development, because an edit shows up at once. A named volume is the right place for a database, because a host path is not the same on every machine. Container root can become the owner of host files on a bind.
:::

:::qa
Why is a Postgres password change ignored?
---
The official image runs init when the data directory is empty and creates the user from `POSTGRES_PASSWORD`. If the volume already holds files, init is skipped. Changing the env does not rewrite the old data.

Alter the password with SQL, or reset the volume and init empty. A reset deletes the demo rows. This is the image's entrypoint rule, not a random Docker mistake. Pin the tag, and do not leave `latest`.
:::

:::qa
What is the difference between `docker compose down` and `down -v`?
---
`down` stops and removes the containers. The volume from the file stays, so the next `up` sees the same data. `down -v` deletes the volumes too. A wrong `-v` ends the demo database.

Down without `-v` first. Pass `-v` only when you want a reset. A project prefix can sit in front of the name. The password in the sample is `demo`. Do not commit a real password in the YAML.
:::

:::qa
Why do people abandon an anonymous volume?
---
A nameless `-v /path`, or a `VOLUME` line in the image, makes Docker assign a hash name. It keeps the data, but you cannot say the name in a sentence. `docker volume ls` shows it. Forgotten, it fills the disk.

A named volume is clearer because `pgdata` tells you what it is. `tmpfs` disappears on restart, so a database should not live there. `volume rm` works only when no container is using it.
:::
