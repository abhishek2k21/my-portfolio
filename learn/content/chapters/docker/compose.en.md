---
title: Compose
slug: compose
section: docker
code: none
description: "Compose starts several containers, a network, and a volume from one YAML file. depends_on does not wait until ready."
tags: [docker, compose, yaml]
---

## Introduction

Compose is a YAML file that runs several containers as one project. Each service is an image or a build, with ports, env, volumes, and networks. docker compose up reads the file and creates the network, the volume, and the containers. docker compose down removes them. The older command docker-compose, with a hyphen, was the v1 tool. Today's command is docker compose, a plugin of the Docker CLI. The idea is the same. The file is often named compose.yaml or docker-compose.yaml. This is not Kubernetes. This is a local stack on one machine.

depends_on is start order, not health. web starts after the db container has started, but the db may not accept connections yet. condition: service_healthy waits only when the db has a healthcheck. Without a healthcheck you only get service_started. In the sample, web is nginx and api is demo-api. There is no secret like a password. APP_MODE is demo. Port 8080 is not written on loopback, so the file shows the shape. On your machine you can add 127.0.0.1. A company stack is not here.

## 1. The file

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: The file
subtitle: Like Myntra showing The file
nodes: Name | Image | Build
captions: key | ref | opt
pill: ok | focus
step: 1. Name | The service name can become the DNS name. | focus: 0
step: 2. Image | image is the template that will run. | focus: 1
step: 3. Build | build makes an image from a local Dockerfile. | focus: 2
:::

### 1.1 Services

:::steps
title: Services
subtitle: Like Myntra and Services
nodes: Name | Image | Build
captions: key | ref | opt
pill: ok | focus
step: 1. Name | The service name can become the DNS name. | focus: 0
step: 2. Image | image is the template that will run. | focus: 1
step: 3. Build | build makes an image from a local Dockerfile. | focus: 2
:::

Under services, web and api are keys. Compose creates containers from those names, with a project prefix. On the project network those names resolve. From inside api, the name web works. image: nginx:1.27 will pull if it is not local. Use build: . when the Dockerfile is in that folder. A service can have both image and build. build creates a local tag. The sample api uses image demo-api:1, so the assumption is that you already built it. The file itself does not run a compiler.

The ports list is the host mapping. "8080:80" is quoted so the colon stays safe. The environment map is runtime env. Treat it as an override of image ENV. volumes and networks are the same ideas as the earlier chapters. The top-level networks: shop declares the network. Compose creates it with the project. You do not have to docker network create yourself. up will do it. Keep the file in git. A .env file can hold passwords, and you should gitignore it. The sample does not need a .env, because there is no secret.

### 1.2 depends_on

:::steps
title: depends_on
subtitle: Like Myntra and depends_on
nodes: Start | Health | App
captions: order | wait | retry
pill: ok | focus
step: 1. Start | The short form is only start order. | focus: 0
step: 2. Health | service_healthy waits for a healthcheck. | focus: 1
step: 3. App | The app should retry on its own. | focus: 2
:::

Under depends_on: web, condition: service_started means the web container has started. Whether the nginx process is ready is a separate question. For a database, write healthcheck: test, interval, and retries, then condition: service_healthy. Without a test, healthy never happens. Many apps still need a connection retry, because a one-second gap can remain after ready. Do not make Compose the whole replacement for your own readiness. A healthcheck is one signal. An app retry is the second.

Do not build a cycle: web depends on api and api depends on web. Compose will error or the start will stick. The order should point one way. If both need each other, use a retry, not a cycle. In the sample, api depends on web only as an example. In a real app, api often depends on the db, not on web. Write the file like your graph. A reviewer should see who comes first in one look.

## 2. Commands

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Commands
subtitle: Like Myntra showing Commands
nodes: Up | Detached | Down
captions: create | -d | remove
pill: ok | focus
step: 1. Up | up creates what is missing and starts it. | focus: 0
step: 2. Detached | -d gives the terminal back. | focus: 1
step: 3. Down | down removes containers and the project network. | focus: 2
:::

### 2.1 up and down

:::steps
title: up and down
subtitle: Like Myntra and up and down
nodes: Up | Detached | Down
captions: create | -d | remove
pill: ok | focus
step: 1. Up | up creates what is missing and starts it. | focus: 0
step: 2. Detached | -d gives the terminal back. | focus: 1
step: 3. Down | down removes containers and the project network. | focus: 2
:::

docker compose up without -d shows logs in the terminal and Ctrl-C stops it. -d leaves it in the background. Then docker compose ps shows status. docker compose logs api is only api logs. docker compose logs -f follows them. down stops and removes containers and removes the file's network. The volume stays until -v, as in the previous chapter. Running up again reuses existing containers if the config is the same. If the config changed, they are recreated.

docker compose pull updates images, not containers. Then up -d can recreate from the new image. pull alone does not change the running container. This is the same rule: new image, new container. compose run api is a one-off container, overriding the service command. It can take different ports. Everyday start is up, not run. Use run when you want a command once, such as a migration. There is no migration in the sample.

### 2.2 The project name

:::steps
title: The project name
subtitle: Like Myntra and The project name
nodes: Dir | Flag | Clash
captions: prefix | -p | two
pill: ok | focus
step: 1. Dir | The folder name can become the project prefix. | focus: 0
step: 2. Flag | -p sets the name yourself. | focus: 1
step: 3. Clash | Two folders can clash on the same name. | focus: 2
:::

Compose prefixes resources with the project name, such as shop_web_1 or folder-web-1. That keeps two projects apart on one machine. If you give two directories the same name, they can become one project and overwrite each other. -p demo sets the prefix. In CI, keep the name explicit. Locally, the folder name is often enough. You will see that prefix in docker ps. The sample output is simplified. Your exact suffix can differ by version.

-f compose.yaml chooses the file path when the name is not standard. More than one -f can merge files. A later file overrides an earlier one. This is useful for a dev override: a base file and compose.dev.yaml. One file is enough in this chapter. Learn override when one file is clear. A bad merge can list a port twice and the error looks odd. docker compose config shows the resolved file first. Read it before you apply.

## 3. Health

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Health
subtitle: Like Myntra showing Health
nodes: Test | Interval | Retries
captions: cmd | time | fail
pill: ok | focus
step: 1. Test | test is the command that is healthy on zero. | focus: 0
step: 2. Interval | interval is how long until it runs again. | focus: 1
step: 3. Retries | After retries it becomes unhealthy. | focus: 2
:::

### 3.1 A healthcheck

:::steps
title: A healthcheck
subtitle: Like Myntra and A healthcheck
nodes: Test | Interval | Retries
captions: cmd | time | fail
pill: ok | focus
step: 1. Test | test is the command that is healthy on zero. | focus: 0
step: 2. Interval | interval is how long until it runs again. | focus: 1
step: 3. Retries | After retries it becomes unhealthy. | focus: 2
:::

A healthcheck runs a command inside the container. Exit 0 is healthy. Non-zero is unhealthy. For HTTP, the image needs curl, or the test keeps failing. wget or the app's own endpoint can work too. An interval of 10s and 5 retries is an example, not a company SLO. A very tight interval spends CPU. Keep it only as tight as startup needs. docker compose ps shows healthy or unhealthy. Blank means no healthcheck is defined.

service_healthy waits for that status. If the healthcheck is wrong, depends_on waits forever and up looks stuck. Read the logs, including healthcheck output. A wrong path, such as /healthz when the app serves /health, does exactly this. First curl the container manually without depends_on. Then write the healthcheck. Keep that order so you do not blame the tool when the path is wrong. The sample web is nginx. Its default page returns 200 on /, not on /health.

### 3.2 Logs

:::steps
title: Logs
subtitle: Like Myntra and Logs
nodes: Svc | Follow | Tail
captions: one | -f | end
pill: ok | focus
step: 1. Svc | logs can take a service name. | focus: 0
step: 2. Follow | -f keeps showing new lines. | focus: 1
step: 3. Tail | --tail is the last lines. | focus: 2
:::

docker compose logs --tail 50 api is the last 50 lines. -f follows after that. Ctrl-C stops the follow, not the container. Logs of every service together are noisy. Give a name. A timestamp comes from --timestamps. The clock can be the container's, a little off from the host. The debug chapter will open logs further. Here, the point is that after up -d, logs is a separate command. Closing the terminal does not stop the container when you used -d.

If a service shows Restarting, the health or the main process is failing. logs first, then compose ps, then config. Running up again in a restart loop is noise. Read the error first. If the image is missing, pull or build. If the port is busy, another project took the same -p. docker compose ps shows which project. Port 8080 already allocated is common when you forgot an old web. Stop it or change the port.

## 4. What it is not

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: What it is not
subtitle: Like Myntra showing What it is not
nodes: Local | K8s | File
captions: host | later | git
pill: ok | focus
step: 1. Local | Compose runs on one Docker host. | focus: 0
step: 2. K8s | A scheduler for many machines is not here. | focus: 1
step: 3. File | The file stays in git, not the image. | focus: 2
:::

### 4.1 One machine

:::steps
title: One machine
subtitle: Like Myntra and One machine
nodes: Local | K8s | File
captions: host | later | git
pill: ok | focus
step: 1. Local | Compose runs on one Docker host. | focus: 0
step: 2. K8s | A scheduler for many machines is not here. | focus: 1
step: 3. File | The file stays in git, not the image. | focus: 2
:::

Compose runs containers on a laptop or on one VM. It does not itself schedule onto another machine. Kubernetes is the next course, where a pod and a node will be defined separately. Do not call them one tool. Compose is for dev and for a small single-host deploy. A cluster, a rolling update, and an autoscaler are not in it. If someone says Compose is production orchestration, the question is: one node or many? One node can be fine. Compose does not promise many nodes.

Review the file the way you review a Dockerfile. Pinned image? Secret? Published database? Do not treat depends_on as ready. Use docker compose config to see the final YAML, after comments. Then up. Then ps. Then one curl. Then down. That loop is the assignment. Do not copy a company's production compose. Their host names and passwords would come with it. Your own demo-api and nginx are enough.

### 4.2 Override carefully

:::steps
title: Override carefully
subtitle: Like Myntra and Override carefully
nodes: Base | Dev | Config
captions: shared | local | see
pill: ok | focus
step: 1. Base | The base file is the shared shape. | focus: 0
step: 2. Dev | A dev file only changes local ports. | focus: 1
step: 3. Config | compose config shows the merge. | focus: 2
:::

Two files make sense when dev wants 8080 and the shared file has no host port. Do not put ports in the base if they exist only for dev. In the dev file write ports: "127.0.0.1:8080:80". -f base -f dev merges them. The wrong order reverses the override. Use compose config to see whether 127.0.0.1 appeared. The sample here is one file, without loopback, so the shape stays small. You can add loopback in the assignment.

Environment variable substitution ${APP_MODE:-demo} can work in a Compose file. The shell-script default works here too. Watch quotes and unset values. If a variable is unset and there is no default, Compose can warn. The sample avoids substitution so the YAML stays straight for the simple parser. When you write ${} in your own file, fill it from .env and do not commit .env. A literal demo in the YAML is safer for now.

## 5. Commands and config

:::company
name: Myntra
url: https://www.myntra.com
hi: Ek team jaise Myntra kai services ko ek Compose file se start kar sakti hai. Yeh Myntra ka private stack nahi hai, sirf Compose ka idea hai.
en: A team like Myntra can start several services from one Compose file. This is not a private stack from Myntra. It is the Compose idea.
:::

:::steps
title: Config
subtitle: Like Myntra reading a config file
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
subtitle: Like Myntra keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This is two services and one network. depends_on is only start order. APP_MODE is demo. There is no password in this file.

```yaml compose.yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "8080:80"
    networks:
      - shop
  api:
    image: demo-api:1
    environment:
      APP_MODE: demo
    depends_on:
      web:
        condition: service_started
    networks:
      - shop
networks:
  shop:
```

Example output, not run in CI:

```output
Network shop created
Container demo-web-1 started
Container demo-api-1 started
```

config shows the resolved YAML first. up -d starts in the background. ps shows status. This site does not run these commands.

```bash compose-up.sh
docker compose -f compose.yaml config
docker compose -f compose.yaml up -d
docker compose -f compose.yaml ps
```

Example output, not run in CI:

```output
NAME            IMAGE         STATUS
demo-web-1      nginx:1.27    Up
demo-api-1      demo-api:1    Up
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Myntra running one command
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
line: Compose runs several containers from one file on one Docker host. | Use this so nobody confuses it with a cluster.
line: depends_on waits for start, not for ready, unless there is a healthcheck. | Use this when the app connects too early.
line: The service name is the DNS name on the project network. | Use this when writing a URL between services.
line: I read compose config before I up the stack. | Use this when two files are merged.
line: down removes containers. It does not remove volumes unless I ask. | Use this before a reset.
line: A demo value in the file is the word demo, not a real password. | Use this before you commit Compose YAML.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The file.** Under services, web and api are keys. Compose creates containers from those names, with a project prefix. On the project network those names resolve. From inside api, the name web works. image: nginx:1.27 will pull if it is not local. Use build: . when the Dockerfile is in that folder. A service can have both image and build. build creates a local tag. The sample api uses image demo-api:1, so the assumption is that you already built it. The file itself does not run a compiler.
- **2. Commands.** docker compose up without -d shows logs in the terminal and Ctrl-C stops it. -d leaves it in the background. Then docker compose ps shows status. docker compose logs api is only api logs. docker compose logs -f follows them. down stops and removes containers and removes the file's network. The volume stays until -v, as in the previous chapter. Running up again reuses existing containers if the config is the same. If the config changed, they are recreated.
- **3. Health.** A healthcheck runs a command inside the container. Exit 0 is healthy. Non-zero is unhealthy. For HTTP, the image needs curl, or the test keeps failing. wget or the app's own endpoint can work too. An interval of 10s and 5 retries is an example, not a company SLO. A very tight interval spends CPU. Keep it only as tight as startup needs. docker compose ps shows healthy or unhealthy. Blank means no healthcheck is defined.
- **4. What it is not.** Compose runs containers on a laptop or on one VM. It does not itself schedule onto another machine. Kubernetes is the next course, where a pod and a node will be defined separately. Do not call them one tool. Compose is for dev and for a small single-host deploy. A cluster, a rolling update, and an autoscaler are not in it. If someone says Compose is production orchestration, the question is: one node or many? One node can be fine. Compose does not promise many nodes.

## Practice Questions

1. What is the difference between docker compose and docker-compose?

:::answer
**Answer:** The first is today's CLI plugin. The hyphenated one is the old v1 tool. The idea is the same.

1. The file can be named compose.yaml.
2. up creates the project.
3. down removes containers and the network.
4. This is one Docker host, not a cluster.

**Edges:** A volume is not deleted by down unless you pass -v.
:::

2. Why is depends_on not ready?

:::answer
**Answer:** The short form only says the other container has started.

1. The process may not be listening yet.
2. service_healthy requires a healthcheck.
3. The app needs a retry.
4. A cycle sticks the start.

**Edges:** A wrong health path makes up wait forever.
:::

3. How does a service name become a URL?

:::answer
**Answer:** On the same project network the name resolves. From api, the name web can work.

1. The project prefix sits on the docker ps container name.
2. The inside port is not the published host port.
3. The laptop needs -p.
4. Do not copy the IP.

**Edges:** Two folders with the same project name can overwrite each other.
:::

4. When do you read compose config?

:::answer
**Answer:** Before up, so you see the merge and the substitution.

1. The order of -f decides the override.
2. A dev file can keep ports local.
3. Keep a secret out of the base file.
4. The resolved YAML is the real plan.

**Edges:** The sample avoids ${} so the YAML parses straight.
:::

5. When does a healthcheck become unhealthy?

:::answer
**Answer:** The test returns non-zero for several retries.

1. Exit 0 is healthy.
2. The test command must exist in the image.
3. A tight interval spends CPU.
4. A blank health in ps means there is no check.

**Edges:** Nginx returns 200 on /, not on /health, unless you add a file.
:::

6. Why is Compose not Kubernetes?

:::answer
**Answer:** It runs on one Docker host. It is not a scheduler for many machines.

1. A rolling update and an autoscaler are not here.
2. A pod and a node are in the next course.
3. Compose is fine for a single host.
4. The file is in git, not the image.

**Edges:** If someone says production, first ask whether it is one node or many.
:::

## Assignment

Write compose.yaml with web on nginx:1.27, port 127.0.0.1:8080:80, api on demo-api:1, APP_MODE demo, and both on a network named shop. Keep depends_on at service_started and write one line on why that is not ready. If Docker is present, run compose config, up -d, ps, curl, and down. Do not pass volume -v. If Docker is not present, write the meaning of the file and of three commands. Do not copy a company compose file.

## Q&A

:::qa
What is a service in a Compose file?
---
A service is the description of a container: image or build, ports, env, networks. The name can become DNS on the project network. Compose creates resources with a project prefix.

up creates what is missing. down removes containers and the network, not the volume unless you pass -v. This is a one-host tool. It is not a scheduler for many nodes.
:::

:::qa
Why should you not call depends_on ready?
---
service_started only means the container process has started. Whether it is listening is what a healthcheck says. service_healthy waits for that check. Without a test, healthy never happens.

The app still needs a retry. Do not build a cycle. A wrong path sticks up. Manual curl first, then the healthcheck.
:::

:::qa
What do you look at after docker compose up -d?
---
compose ps shows status. logs with a service name shows output. -f is follow, and Ctrl-C does not stop the container. If the port is busy, another project took the same mapping.

pull changes images, not the running container. For a new image, up again, which can recreate. config shows the resolved file first.
:::

:::qa
Why does the project name matter?
---
It is the prefix of container, network, and volume names. Two folders with the same name can become one project and clash. -p fixes the name.

You will see the prefix in ps. The sample suffix is simplified. Keep the name explicit in CI. The folder name is often enough locally when you do not give two projects the same name.
:::

:::qa
Where do you not put a secret in a Compose file?
---
Not in the base file that goes to git. A demo literal is fine. A real password belongs in .env, and .env is gitignored. Use ${} substitution when there is a default.

The sample avoids substitution so the YAML stays straight. Do not open a database on a public port with a demo password. A dev override can keep a loopback port.
:::

:::qa
Why do both a healthcheck and an app retry exist?
---
A healthcheck tells Compose whether the container is healthy. It does not absorb every transient error. The app needs a connection retry because a small gap can remain after ready.

Exit 0 is healthy. The command must exist in the image. Do not turn the interval into an SLO. Nginx's default page is /. /health is 200 only when you create it.
:::

