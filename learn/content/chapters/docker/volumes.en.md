---
title: Volumes
slug: volumes
section: docker
code: none
description: "The container writable layer does not keep data. A named volume and a bind mount keep data separately."
tags: [docker, volume, bind-mount]
---

## Introduction

The writable layer of a container goes away with that container. docker rm deletes data that lived only in that layer. Put a database, uploads, and logs you want to keep into a volume. A named volume is disk space Docker manages. You give it a name, such as pgdata, and join it to a path inside the container, such as /var/lib/postgresql/data. When the container is deleted, the volume can remain. A new container with the same name sees the same data. This is not an image layer. The image is a read-only template. A volume is runtime storage.

A bind mount is different. It sticks a folder on your host directly onto a path in the container. In dev this is useful for source code, because an edit shows up at once. In production a named volume is more portable, because a host path is not the same on every machine. tmpfs lives in memory and goes away on restart. An anonymous volume appears when the image declares VOLUME and you do not give a name. It keeps data too and fills the disk if you forget it. The sample password is only the word demo. A company database is not here.

## 1. The layer is not the data

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: The layer is not the data
subtitle: Like Flipkart showing The layer is not the data
nodes: Write | Rm | Image
captions: layer | gone | safe
pill: ok | focus
step: 1. Write | Writes go to the writable layer. | focus: 0
step: 2. Rm | rm deletes that layer. | focus: 1
step: 3. Image | The image itself is not deleted. | focus: 2
:::

### 1.1 What rm takes

:::steps
title: What rm takes
subtitle: Like Flipkart and What rm takes
nodes: Write | Rm | Image
captions: layer | gone | safe
pill: ok | focus
step: 1. Write | Writes go to the writable layer. | focus: 0
step: 2. Rm | rm deletes that layer. | focus: 1
step: 3. Image | The image itself is not deleted. | focus: 2
:::

If you create a table inside a postgres container and do not attach a volume, the table is in the writable layer. After docker rm the table is gone. A new container starts with an empty data directory. People understand this when demo data disappears. Before a backup, confirm the data is on a volume, not on the layer. docker inspect shows Mounts. An empty list means no volume. Inspect first, then rm. A run with --rm deletes the layer on exit. Do not put --rm on a database.

A file copied into the image is not a volume. It comes back in every new container, because it is part of a layer. If you change it inside one container, the change is only in that container's layer. The image shows the old file again on a new container. If an interview asks, say it clearly. The template is in the image. Mutable data is in the volume. If you mix both on one path, the volume hides that path. The image file under the mount is not visible unless the volume is empty and Docker copies it in. Postgres surprises people here.

### 1.2 Inspect mounts

:::steps
title: Inspect mounts
subtitle: Like Flipkart and Inspect mounts
nodes: Mounts | Dest | Name
captions: list | path | vol
pill: ok | focus
step: 1. Mounts | The Mounts list shows a volume or a bind. | focus: 0
step: 2. Dest | Destination is the path inside the container. | focus: 1
step: 3. Name | Name belongs to a named volume. | focus: 2
:::

The JSON of docker inspect web contains a Mounts array. Type is volume or bind. Destination is the container path. Source is the real place on the host, Docker's folder for a named volume, your path for a bind. Name exists only on a named volume. The sample output is kept short. A full inspect is very long. You can extract Mounts with jq, and you can also search for the key without jq. It is enough here to look at Mounts before rm. Empty Mounts plus important data means the data is about to die.

An anonymous volume has a long hash as its Name. docker volume ls shows it. It can remain after container rm. docker volume prune removes unused volumes. Run prune only after ls shows there is no name you need. A wrong prune deletes a database. Do not put prune in the assignment for this chapter. Only list and inspect. On production, prune is a reviewed change, not a habit. Name the demo volume pgdata so you can recognize it.

## 2. A named volume

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: A named volume
subtitle: Like Flipkart showing A named volume
nodes: Create | Mount | Keep
captions: name | -v | rm
pill: ok | focus
step: 1. Create | docker volume create makes the name. | focus: 0
step: 2. Mount | -v joins the name and the container path. | focus: 1
step: 3. Keep | Container rm does not delete the volume. | focus: 2
:::

### 2.1 Create and mount

:::steps
title: Create and mount
subtitle: Like Flipkart and Create and mount
nodes: Create | Mount | Keep
captions: name | -v | rm
pill: ok | focus
step: 1. Create | docker volume create makes the name. | focus: 0
step: 2. Mount | -v joins the name and the container path. | focus: 1
step: 3. Keep | Container rm does not delete the volume. | focus: 2
:::

docker volume create pgdata creates a volume on disk. docker run -v pgdata:/var/lib/postgresql/data joins the image data dir to that volume. On the first start, database files initialize inside the volume. After container rm, docker run with the same -v finds those files again. The password env POSTGRES_PASSWORD is demo. A real password comes from the environment, not from the image, and is not committed in git. The sample YAML writes demo so you can see the shape. Do not treat it as a production copy.

The left side is the volume name and the right side is the container path. Reversing them puts data in the wrong place. Quotes are there so the colon stays calm for the parser and the shell. docker volume inspect pgdata shows the Mountpoint, the folder on the host. Do not edit that folder by hand while the container is running. Permissions can be root. For a backup, a safer pattern is to run another container that copies the volume into a tar. You do not have to enter the host path with sudo. The idea of the command is enough here.

### 2.2 The Postgres surprise

:::steps
title: The Postgres surprise
subtitle: Like Flipkart and The Postgres surprise
nodes: Init | Hide | Pass
captions: once | mount | env
pill: ok | focus
step: 1. Init | Init happens when the data dir is empty. | focus: 0
step: 2. Hide | A mount can hide the image files. | focus: 1
step: 3. Pass | The password is set only on the first init. | focus: 2
:::

The official postgres image runs init when the data dir is empty and creates the user from POSTGRES_PASSWORD. If the volume already has files, init is skipped. You change the password env and think the password changed. It did not, because the old data is in the volume. For a new password, either alter it with SQL, or remove the volume and let init run empty. An empty init deletes demo data. So first understand whether the volume is full or empty. This is not a Docker bug. It is the image entrypoint rule.

A version upgrade is tied to the volume too. A Postgres major version often does not read an old data dir directly. A new image can fail on the old volume. The upgrade is a separate dump and restore. In this chapter version 16 is pinned. Do not use latest, or tomorrow 17 can arrive and reject the old volume. Pinning the tag is the same idea as in the layers chapter. The data format should match the image version. A volume is portable. It does not do a magic upgrade.

## 3. A bind mount

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: A bind mount
subtitle: Like Flipkart showing A bind mount
nodes: Host | Cont | Live
captions: left | right | edit
pill: ok | focus
step: 1. Host | The left side is a host folder. | focus: 0
step: 2. Cont | The right side is the container path. | focus: 1
step: 3. Live | An edit on the host shows inside the container too. | focus: 2
:::

### 3.1 A host path

:::steps
title: A host path
subtitle: Like Flipkart and A host path
nodes: Host | Cont | Live
captions: left | right | edit
pill: ok | focus
step: 1. Host | The left side is a host folder. | focus: 0
step: 2. Cont | The right side is the container path. | focus: 1
step: 3. Live | An edit on the host shows inside the container too. | focus: 2
:::

docker run -v "$PWD/demo-notes:/data" image joins the host demo-notes folder to /data in the container. Write a file on the host and the container sees it at once. This is fine for a dev server. A production container does not get your laptop's $PWD. The path can behave differently on Linux and on Docker Desktop. A named volume hides that difference. Choose a bind when you deliberately want to show host files. Otherwise choose a named volume. Both can be written with -v. If the left side has a slash, it is a bind. If it is a name, it is a volume. Remember that rule.

A bind mount uses the host's permissions. If the container root creates a file, the owner on the host can be root too. You cannot edit your own file. Matching the user id in dev, or using a named volume, reduces that pain. The :ro flag is a read-only mount. :ro is good for a config file, so the container cannot change it. Do not put :ro on a database dir, or writes fail. In the sample the data dir is read-write. Config can be a separate mount.

### 3.2 tmpfs and anonymous

:::steps
title: tmpfs and anonymous
subtitle: Like Flipkart and tmpfs and anonymous
nodes: Tmp | Anon | List
captions: ram | hash | see
pill: ok | focus
step: 1. Tmp | tmpfs stays in memory. | focus: 0
step: 2. Anon | An anonymous volume is named with a hash. | focus: 1
step: 3. List | volume ls shows them. | focus: 2
:::

docker run --tmpfs /tmp image keeps /tmp in memory. That can be right for a secret scratch file, because it does not write to disk. Data goes away on restart. tmpfs is wrong for a database. An anonymous volume appears when you write -v /var/lib/postgresql/data without a name, or when the image has a VOLUME line. Docker assigns a hash name itself. You forget it. A named volume is better because the name can appear in your sentence. When you say pgdata, you know what it is.

docker volume ls and docker volume rm pgdata work when no container is using it. You will get an in-use error otherwise. Stop and rm the container first, then volume rm, if you really want to delete the data. When the demo ends you can remove your own pgdata. Do not remove a volume on a shared machine. The name pgdata is a demo. A production name is a team convention. The convention here is only that the name is meaningful and the password does not show more than the word demo.

## 4. A volume in Compose

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: A volume in Compose
subtitle: Like Flipkart showing A volume in Compose
nodes: Svc | Vol | Top
captions: db | pgdata | name
pill: ok | focus
step: 1. Svc | The db service runs the postgres image. | focus: 0
step: 2. Vol | Volume pgdata is joined to the data dir. | focus: 1
step: 3. Top | The top-level volumes key declares the name. | focus: 2
:::

### 4.1 The shape of the file

:::steps
title: The shape of the file
subtitle: Like Flipkart and The shape of the file
nodes: Svc | Vol | Top
captions: db | pgdata | name
pill: ok | focus
step: 1. Svc | The db service runs the postgres image. | focus: 0
step: 2. Vol | Volume pgdata is joined to the data dir. | focus: 1
step: 3. Top | The top-level volumes key declares the name. | focus: 2
:::

In a Compose file the volumes list sits inside the service, and volumes: pgdata is declared at the bottom of the file. Compose can create the name even without the top-level declare, but declaring it is clearer in review. POSTGRES_PASSWORD in environment is demo. Replace it later from a secret manager. The file can go into git because the value is demo. Do not commit a real password. depends_on is not in this file. Only storage is being shown. Networks and depends are later chapters.

docker compose up db creates the volume and starts the container, if Docker is present. docker compose down removes the container. The volume stays until you write down -v. Here -v deletes volumes. A wrong -v deletes demo data. First down without -v, and the data is safe. Add -v only when you really want a reset. Remember this flag apart from rm. The sample output shows the volume create. On your machine the name can have a project prefix, such as folder_pgdata. That is normal.

### 4.2 What to commit

:::steps
title: What to commit
subtitle: Like Flipkart and What to commit
nodes: Yaml | Pass | Data
captions: yes | no | no
pill: ok | focus
step: 1. Yaml | Commit the volume name in the YAML. | focus: 0
step: 2. Pass | Do not commit a real password. | focus: 1
step: 3. Data | Volume data does not go into git. | focus: 2
:::

The Compose file goes into git, not the postgres data files. Data stays in a local volume and is different for each developer. So the rows I have will not be the rows you have. Run a test seed separately. A company production database is not attached by this file. Only the shape can be the same. In an interview, say: schema comes from the image or a migration, rows stay in the volume, and the secret comes from the environment. Three places, three rules.

If someone commits a data folder into git, the repo bloats and secrets can come along. Put data/ in .gitignore if you are using a bind mount. A named volume stays outside git, so it is the safer default. Use a bind mount when the editor needs the files. Both can exist together: source as a bind, the database as a named volume. The sample has only a named volume. The next chapter will join containers by name on a network.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart database data ko volume mein rakh sakti hai. Yeh Flipkart ka private disk nahi hai, sirf volume ka idea hai.
en: A team like Flipkart can keep database data in a volume. This is not a private disk from Flipkart. It is the volume idea.
:::

:::steps
title: Config
subtitle: Like Flipkart reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Flipkart keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

The password is only demo. Do not treat it as a real secret and do not keep a real value in git. The volume can remain after the container is deleted.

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

Example output, not run in CI:

```output
Volume pgdata created
Container demo-db-1 started
```

A project prefix can sit in front of the name. This is not a path on a company disk.

```bash volume-ls.sh
docker volume ls
docker inspect db --format '{{range .Mounts}}{{.Type}} {{.Name}} {{.Destination}}{{end}}'
```

Example output, not run in CI:

```output
DRIVER    VOLUME NAME
local     pgdata
volume pgdata /var/lib/postgresql/data
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Flipkart running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The writable layer dies with the container. A volume can stay. | Use this when someone loses database rows after rm.
line: A slash on the left of -v is a bind. A name is a volume. | Use this to read a run command quickly.
line: Postgres sets the password only when the data directory is empty. | Use this when an env change seems ignored.
line: I do not put a real password in the Compose file. The sample says demo. | Use this before you commit YAML.
line: down keeps the volume. down -v deletes it. | Use this before you reset a demo.
line: I look at Mounts before I remove a container that might hold data. | Use this as the safety check.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The layer is not the data.** If you create a table inside a postgres container and do not attach a volume, the table is in the writable layer. After docker rm the table is gone. A new container starts with an empty data directory. People understand this when demo data disappears. Before a backup, confirm the data is on a volume, not on the layer. docker inspect shows Mounts. An empty list means no volume. Inspect first, then rm. A run with --rm deletes the layer on exit. Do not put --rm on a database.
- **2. A named volume.** docker volume create pgdata creates a volume on disk. docker run -v pgdata:/var/lib/postgresql/data joins the image data dir to that volume. On the first start, database files initialize inside the volume. After container rm, docker run with the same -v finds those files again. The password env POSTGRES_PASSWORD is demo. A real password comes from the environment, not from the image, and is not committed in git. The sample YAML writes demo so you can see the shape. Do not treat it as a production copy.
- **3. A bind mount.** docker run -v "$PWD/demo-notes:/data" image joins the host demo-notes folder to /data in the container. Write a file on the host and the container sees it at once. This is fine for a dev server. A production container does not get your laptop's $PWD. The path can behave differently on Linux and on Docker Desktop. A named volume hides that difference. Choose a bind when you deliberately want to show host files. Otherwise choose a named volume. Both can be written with -v. If the left side has a slash, it is a bind. If it is a name, it is a volume. Remember that rule.
- **4. A volume in Compose.** In a Compose file the volumes list sits inside the service, and volumes: pgdata is declared at the bottom of the file. Compose can create the name even without the top-level declare, but declaring it is clearer in review. POSTGRES_PASSWORD in environment is demo. Replace it later from a secret manager. The file can go into git because the value is demo. Do not commit a real password. depends_on is not in this file. Only storage is being shown. Networks and depends are later chapters.

## Practice Questions

1. Why is the writable layer not enough for a database?

:::answer
**Answer:** docker rm deletes that layer. A new container starts empty.

1. If the table was in the layer, it is gone after rm.
2. An image COPY comes back. Mutable data does not.
3. If inspect Mounts is empty, there is no volume.
4. Do not put --rm on a database.

**Edges:** Look at Mounts first, then rm. Empty mounts plus important data means the data is about to die.
:::

2. What is the difference between a named volume and a bind mount?

:::answer
**Answer:** Docker manages a named volume. A bind sticks a host folder on directly.

1. If the left side has a slash, it is a bind.
2. If it is a name, it is a volume.
3. A bind is useful for dev source.
4. A named volume is independent of a machine path.

**Edges:** On a bind, container root can become the owner of host files.
:::

3. Why does changing the Postgres password env not change the password?

:::answer
**Answer:** Init runs only on an empty data dir. An old volume skips init.

1. POSTGRES_PASSWORD is used on the first init.
2. If the volume has files, the password stays.
3. Alter the password with SQL, or reset the volume.
4. A reset deletes demo data.

**Edges:** The latest tag can bring a new major version tomorrow that rejects the old volume.
:::

4. Why is an anonymous volume a bad default?

:::answer
**Answer:** The name is a hash, you forget it, and it fills the disk.

1. volume ls shows it.
2. A named volume can appear in a sentence.
3. tmpfs goes away on restart.
4. A database should not run on tmpfs.

**Edges:** volume rm works only when no container is using it.
:::

5. What does Compose down -v delete?

:::answer
**Answer:** Volumes as well as containers. Without -v the volume stays.

1. First down without -v.
2. Add -v only when you want a reset.
3. A project prefix can sit in front of the name.
4. The password in the sample is demo.

**Edges:** Do not commit a real password in the YAML. The word demo is fine.
:::

6. Why does volume data not go into git?

:::answer
**Answer:** The data is on local disk. Only the Compose file and the name go into git.

1. Each developer can have different rows.
2. Schema comes from a migration.
3. The secret comes from the environment.
4. Gitignore a bind folder.

**Edges:** A company production database is not attached by this sample.
:::

## Assignment

Write a Compose file with postgres:16, POSTGRES_PASSWORD set only to demo, and a named volume pgdata joined to the data dir. Declare top-level volumes. If Docker is present, up it, see the name in docker volume ls, rm one container and see whether the volume remained, then down without -v. If Docker is not present, write three lines: why the layer is not enough, the difference between named and bind, and why the password init happens only on an empty volume. Do not attach a dump of a real database.

## Q&A

:::qa
How do you separate a volume from an image layer?
---
An image layer is a read-only template. The writable layer dies with the container. A volume is runtime disk that can remain after container rm. A copied file comes back in a new container. A table that lived only in the layer does not.

inspect Mounts tells you this. An empty list means the data will go with rm. Give a database a volume. Do not put --rm on a database.
:::

:::qa
When do you choose a named volume or a bind mount?
---
A named volume is Docker's folder, by name. A bind is a host path. A slash on the left is a bind. A plain name is a volume. Use a bind for dev source. Use a named volume for a database, so you do not write a path for every machine.

Bind permissions are the host's. Container root can become the owner of your files. :ro is for config, not for a data dir.
:::

:::qa
Why does a Postgres password change get ignored?
---
The image init runs only when the data directory is empty. If the volume already has files, the password env is not applied. The old password is inside the data.

Change it with SQL, or remove the volume and let init run again. A new init deletes the old demo data. Pin the tag. latest as the next major version can reject the old data dir.
:::

:::qa
What are an anonymous volume and tmpfs?
---
An anonymous volume is named with a hash. Docker creates it when you do not give a name. It fills the disk and gets forgotten. tmpfs is in memory and goes away on restart. Fine for scratch, not for a database.

A named volume is the default because you can say pgdata. rm works only when no container is using it. ls before prune.
:::

:::qa
What is the difference between Compose down and down -v?
---
down removes the container and the network. The volume stays. down -v also deletes volumes. A wrong -v ends the demo data. First without -v.

The volume name can take a project prefix. Keep the password as demo in the YAML, and do not commit a real secret. Data files do not go into git. Only the shape of the file does.
:::

:::qa
Why not back up a volume by editing the host folder?
---
The mountpoint can be owned by root and the container may have it locked. A safer pattern is another container that copies the volume into a tar. Changing files by hand can corrupt them.

The idea is enough. Do not invent a company data path. List demo pgdata on your own machine, then leave it.
:::

