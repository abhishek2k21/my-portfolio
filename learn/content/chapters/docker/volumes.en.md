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

If you leave a database inside a container's writable layer, `docker rm` wipes out your tables and the next container starts completely empty. In interviews, you will be asked how a named volume differs from a bind mount, and why updating the `POSTGRES_PASSWORD` environment variable does not change an existing database's password. Where you'll see this in a real job is keeping persistent data on a volume, running schema changes via migrations, and injecting secrets from the environment. An empty `Mounts` list in `docker inspect` is a warning sign that your data is at risk. This chapter explains how container storage works.

## Definition

A volume is persistent storage that lives outside the container's lifecycle. The English term is volume. A container's writable layer disappears when `docker rm` removes the container, whereas a named volume is a disk area managed by Docker—you give it a name like `pgdata` and attach it to a container path like `/var/lib/postgresql/data`. The volume outlives the container, so a new container attached to the same volume sees all the previous data.

For example, running `docker run -v pgdata:/var/lib/postgresql/data postgres:16` maps the named volume on the left to the container's data directory on the right; this is runtime storage, not an image layer.

## How it works

### Why the layer is not the data

If you create a table inside a Postgres container without attaching a volume, that table lives only in the container's writable layer. Once you run `docker rm`, the table is gone and the next container starts with an empty data directory. Always confirm data lives on a volume before taking backups or deleting containers: the `Mounts` array in `docker inspect` shows the mount type, source, destination, and name, and an empty list means no volume is attached. Never pass `--rm` on a database container, because `--rm` deletes the writable layer as soon as the container exits.

A file `COPY`'d into an image is not a volume either—it is part of an image layer, so every new container starts with that original file, while runtime edits stay isolated inside that container's writable layer. Mounting a volume hides whatever was at that path in the image, except when an empty volume is initialized with files from the image. Postgres catches many beginners off guard here: on its very first start, it populates the empty volume, and every subsequent start reads those existing files from the volume instead of re-copying from the image.

An anonymous volume is created when you pass `-v /var/lib/postgresql/data` without a name. Docker generates a random hash name that is easy to forget, slowly filling up your disk. Run `docker volume ls` to inspect existing volumes, and only prune after checking the list carefully—an accidental prune can wipe a database.

### A named volume and Postgres init

`docker volume create pgdata` creates a volume on disk, and `docker run -v pgdata:/var/lib/postgresql/data` mounts it to Postgres's data directory. On the first start, Postgres initializes its database files inside that volume, and even after you remove and recreate the container, passing the same `-v` brings those files right back. Always put the volume name on the left and the container path on the right; reversing them puts data in the wrong place.

`POSTGRES_PASSWORD` is passed from the environment rather than baked into the image (use a placeholder like `demo` in examples, and never commit real passwords to Git). The official Postgres image only runs initialization—and sets the password from that environment variable—when the data directory is empty. If the volume already contains files, initialization is skipped, which is why changing `POSTGRES_PASSWORD` later has no effect. To update the password, either alter it with SQL or remove the volume and reinitialize from scratch (which deletes existing data); this is the image entrypoint's rule, not a Docker bug.

A newer Postgres major version often cannot read an older data directory directly, so using `latest` can unexpectedly pull a new major version and reject your existing volume. Pin the tag—such as `postgres:16` in our example—so the data format matches the image. Finally, `docker volume rm pgdata` only succeeds when no container is using that volume, so remove the container first if you truly intend to delete the data.

### Bind, tmpfs, and Compose

A bind mount attaches a host folder directly to a container path: `docker run -v "$PWD/demo-notes:/data"` links your local `demo-notes` folder to `/data` so edits appear immediately, which is great for source code during development. However, a production container does not have your laptop's `$PWD`, and host paths behave differently across Linux and Docker Desktop, whereas a named volume abstracts those differences away. Both use the `-v` flag, and the rule is simple: a path with a slash on the left is a bind mount, while a plain name is a named volume.

Using `:ro` (read-only) works well for config files, though you should never put `:ro` on a database directory. Meanwhile, `tmpfs` stores data in memory only and disappears on restart, making it unsuitable for a database.

In a Compose file, each service lists its `volumes`, and the top-level `volumes:` section declares `pgdata`. Running `docker compose down` stops and removes the containers while keeping the volume intact, whereas `docker compose down -v` deletes the volumes as well. Always run `down` without `-v` first, and pass `-v` only when you intentionally want a clean reset. Commit the Compose file to Git, never the database files—and a named volume already lives outside your Git repository.

| | Named volume | Bind mount |
| --- | --- | --- |
| What it is | A disk area Docker manages, with a name | A host folder, attached directly |
| Syntax | `-v pgdata:/var/lib/postgresql/data` | `-v "$PWD/demo-notes:/data"` |
| When to use | A database or uploads that should outlive the container | Source or config the editor should see during development |
| Speed or memory | Docker handles the path, and it stays outside git | The host's disk and permissions |
| Common pitfall | Expecting a password env to re-init when data is already there | Forgetting the slash on the left and creating a name, or a root owner |

Pick a named volume for a database, because a host path is not the same on every machine and the name can sit in a sentence.

## Example

The password is only `demo`. Do not treat it as a real secret. The volume can remain after the container is deleted.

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

A project prefix can sit in front of the name. This is not a company disk path. 

```bash volume-ls.sh
docker volume ls
```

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
