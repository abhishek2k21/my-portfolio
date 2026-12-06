---
title: Networks
slug: networks
section: docker
code: none
description: "On a user-defined bridge, containers find each other by name. Publishing a port is a separate step."
tags: [docker, network, dns]
---

## Introduction

Each container gets its own network namespace, by default. Inside it, localhost is only that container. Another container is not found through localhost. Docker places them on a bridge network and gives them an IP. The old default bridge does not give DNS by name. On a user-defined bridge, the container name becomes a DNS name. A container named api can be called as http://api:8080 from web, when both are on that network. That is not the host port. That is an address between containers. Publish, -p, joins the host separately.

docker network create demo-net creates the network. docker run --network demo-net --name api image puts the container on it. Without --name the DNS name is random, so give a name. docker network inspect demo-net shows the container list. The host network, on a Linux engine, gives the container the host network and isolation drops. The none network removes networking. On Docker Desktop, host network behavior is not the same as on a Linux server. The focus of this chapter is the user-defined bridge. Sample IPs are examples. A company VPC is not here.

## 1. Bridge

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Bridge
subtitle: Like Uber showing Bridge
nodes: Default | User | Name
captions: ip | dns | set
pill: ok | focus
step: 1. Default | The default bridge gives an IP, not DNS by name. | focus: 0
step: 2. User | A user-defined bridge resolves by name. | focus: 1
step: 3. Name | --name is that DNS name. | focus: 2
:::

### 1.1 Default and user-defined

:::steps
title: Default and user-defined
subtitle: Like Uber and Default and user-defined
nodes: Default | User | Name
captions: ip | dns | set
pill: ok | focus
step: 1. Default | The default bridge gives an IP, not DNS by name. | focus: 0
step: 2. User | A user-defined bridge resolves by name. | focus: 1
step: 3. Name | --name is that DNS name. | focus: 2
:::

Old tutorials used --link. That is legacy. In new code, use a user-defined network. docker network create demo-net creates a bridge. Give both containers --network demo-net. Then ping or curl api from inside web works, when api is listening. Do not memorize the IP. The IP can change when the container is recreated. The name stays. So do not write an IP in config. Write the name. docker network ls shows every network. The one named bridge is the default, separate from demo-net.

One container can sit on several networks, but keep one at the start. The name must be unique on that network. Two containers with the same --name produce an error, as in the earlier chapter. An alias can be added with --network-alias. For everyday work the container name is enough. DNS exists only inside that network. Your laptop does not know the names on demo-net. The laptop needs a publish. There are two audiences: another container, and the host. Do not mix them into one URL.

### 1.2 localhost is the wrong name

:::steps
title: localhost is the wrong name
subtitle: Like Uber and localhost is the wrong name
nodes: Self | Peer | Host
captions: local | name | port
pill: ok | focus
step: 1. Self | A container's localhost is that container. | focus: 0
step: 2. Peer | The other container is reached by its name. | focus: 1
step: 3. Host | The host is reached through the published port. | focus: 2
:::

Inside web, curl http://localhost:8080 asks web itself, not api. If api is another container, the URL should be http://api:8080, on the port api listens to inside its container. That port is not the host port from -p. -p 8080:80 means host 8080 and container 80. Container to container should call 80, not 8080, when 80 is the inside port. This is a double confusion: localhost is the wrong host, and the port can be the wrong side. Check them separately.

When you test from the host, curl http://127.0.0.1:8080 uses the published mapping. The same URL inside the container can be wrong. In a debug note, write where you are standing. docker exec web curl ... is the inside test. curl on the laptop is the outside test. The two fail for different reasons. exec works when curl exists in the container. If it does not, run a debugging image temporarily on the network. The shape of the command is enough in the sample.

## 2. Publish

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Publish
subtitle: Like Uber showing Publish
nodes: Map | All | One
captions: -p | ip | loop
pill: ok | focus
step: 1. Map | -p joins a host port to a container port. | focus: 0
step: 2. All | Without an IP, publish can sit on all host interfaces. | focus: 1
step: 3. One | 127.0.0.1:8080:80 gives only the local host. | focus: 2
:::

### 2.1 A path to the host

:::steps
title: A path to the host
subtitle: Like Uber and A path to the host
nodes: Map | All | One
captions: -p | ip | loop
pill: ok | focus
step: 1. Map | -p joins a host port to a container port. | focus: 0
step: 2. All | Without an IP, publish can sit on all host interfaces. | focus: 1
step: 3. One | 127.0.0.1:8080:80 gives only the local host. | focus: 2
:::

-p 8080:80 can open 8080 on every interface. Other machines can reach the laptop if a firewall does not stop them. -p 127.0.0.1:8080:80 opens only loopback on that machine. Loopback is safer for a demo. In production a reverse proxy often listens on 80 or 443 and reaches the container over the inside network, without publishing the app port on the host. That is a later design. For now, understand -p: it is not a DNS name. It is a socket on the host.

Publish works only when something inside the container is listening on that port. If the process binds to 127.0.0.1 inside the container, publish looks broken too, because publish arrives on the container's outer interface, not on its localhost. The app should listen on 0.0.0.0 inside the container. This is the idea from the Linux network chapter, now inside a container namespace. Run ss inside the container if the image has ss. Otherwise read the logs to see which address the app bound.

### 2.2 host and none

:::steps
title: host and none
subtitle: Like Uber and host and none
nodes: Host | None | Bridge
captions: share | off | default
pill: ok | focus
step: 1. Host | The host network takes the host namespace. | focus: 0
step: 2. None | none removes the network. | focus: 1
step: 3. Bridge | Keep everyday work on a bridge. | focus: 2
:::

--network host does not give the container its own IP. It shares the host ports. -p stops meaning anything. Two containers cannot listen on the same port. Isolation is low. This is true on the Linux Docker Engine. Docker Desktop runs through a VM, so host network there can differ from what you expect. In an interview, say: host network when you mean to drop isolation, otherwise a user-defined bridge. none when the container does not need a network, such as a batch job that only reads files.

An internal network, internal: true in Compose, does not open that network outward. This is useful for databases: api sees them by name, and the laptop does not see them directly. Keep publish only on web. Do not put -p on the database even in a demo, unless you want psql from the host. If you do, publish on 127.0.0.1, not on 0.0.0.0. This small rule keeps data off the laptop Wi-Fi. There is no company VPC diagram here. Only Docker network types.

## 3. Inspect and debug

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Inspect and debug
subtitle: Like Uber showing Inspect and debug
nodes: Ls | Inspect | Exec
captions: nets | members | curl
pill: ok | focus
step: 1. Ls | network ls shows every network. | focus: 0
step: 2. Inspect | inspect shows the members. | focus: 1
step: 3. Exec | Run curl inside with exec. | focus: 2
:::

### 3.1 Who is attached

:::steps
title: Who is attached
subtitle: Like Uber and Who is attached
nodes: Ls | Inspect | Exec
captions: nets | members | curl
pill: ok | focus
step: 1. Ls | network ls shows every network. | focus: 0
step: 2. Inspect | inspect shows the members. | focus: 1
step: 3. Exec | Run curl inside with exec. | focus: 2
:::

The Containers object of docker network inspect demo-net has names and IPs. If api is not in the list, it is not on the network. docker network connect demo-net api can join it later, without a recreate. Disconnect separates it. You can move a running container. It is still better to write --network on the new run so a compose file or a script does not forget. The IP in inspect is an example. Do not copy it into config.

A DNS failure from curl says Could not resolve host api. That means the name is not on that network. Connection refused means the name resolved and nobody is listening on the port. Timeout means no path, or the wrong network. These three messages are like the earlier network chapter. Read them inside the container. If you read them on the host, you are talking about the published port, not the name. Write down where the test ran.

### 3.2 More than one network

:::steps
title: More than one network
subtitle: Like Uber and More than one network
nodes: One | Front | Back
captions: start | web | db
pill: ok | focus
step: 1. One | One network is enough at the start. | focus: 0
step: 2. Front | Give web the publish. | focus: 1
step: 3. Back | Give the database only an inside name. | focus: 2
:::

A simple shape: web and api on demo-net. -p only on web. web calls api by name. If there is a database, it is also on demo-net, without publish. api calls the database at db:5432. The laptop cannot call db:5432. That is fine. You want it that way. If you want the database from the laptop, add a loopback publish separately, not forever. Compose in the next chapter writes this shape in a file. For now, understand it from two docker run commands.

Remove the network with docker network rm demo-net when no container is attached. Otherwise you get an in-use error. Remove the containers first. Do not rm the default bridge. That belongs to Docker. demo-net belongs to you. On a shared machine, do not remove someone else's network. The name demo-net exists so it clearly looks like a tutorial. A team gives the production name. There is no invented company subnet here.

## 4. A wrong assumption

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: A wrong assumption
subtitle: Like Uber showing A wrong assumption
nodes: Recreate | Name | Config
captions: new | stay | name
pill: ok | focus
step: 1. Recreate | A new container can take a new IP. | focus: 0
step: 2. Name | The name stays as long as you pass the same --name. | focus: 1
step: 3. Config | Write the name in config, not the IP. | focus: 2
:::

### 4.1 The IP is not stable

:::steps
title: The IP is not stable
subtitle: Like Uber and The IP is not stable
nodes: Recreate | Name | Config
captions: new | stay | name
pill: ok | focus
step: 1. Recreate | A new container can take a new IP. | focus: 0
step: 2. Name | The name stays as long as you pass the same --name. | focus: 1
step: 3. Config | Write the name in config, not the IP. | focus: 2
:::

People copy an IP from inspect into application.properties. On the next deploy the IP changes and the app breaks. Keep an env variable API_BASE=http://api:8080. That name travels with the network. Baking an IP into a properties file in the image is two mistakes at once: environment inside a layer, and an unstable address. Use runtime -e. A name like the sample APP is enough. No real service-discovery product is required here.

A restart policy can bring the container back, and the IP can still change. --restart unless-stopped starts it again after a crash. That is not a substitute for the network. The name still stays correct. Know the policy by name only; the debug chapter can use it. For now, treat the DNS name as the stable identifier, not the IP. The host publish port is one you choose, and it stays stable until you change -p.

### 4.2 A small security note

:::steps
title: A small security note
subtitle: Like Uber and A small security note
nodes: Publish | Loop | Db
captions: less | demo | inside
pill: ok | focus
step: 1. Publish | Do not publish a port that should not be outside. | focus: 0
step: 2. Loop | Keep a demo publish on loopback. | focus: 1
step: 3. Db | Keep the database on an inside name. | focus: 2
:::

Giving every container -p turns the laptop into a server. On Wi-Fi someone else can open your demo database if the password is demo and the bind is 0.0.0.0. Do not put a demo password on a public port. Either remove the publish, or keep it on 127.0.0.1. This is local safety, not a claim about a company firewall. You are responsible for your machine. The course commands are examples. Do not run them blindly on an open network.

Outbound network from inside the image is also a decision. The none network turns that decision off. A container that only converts a file does not need a network. Less network is less risk. This is not perfect security. The kernel is still shared. Still, do not publish everything by default. One interview sentence: a user-defined bridge for names, publish only the edge, leave the database unpublished. That is enough.

## 5. Commands and config

:::company
name: Uber
url: https://www.uber.com
hi: Ek team jaise Uber do containers ko ek user-defined network pe naam se jod sakti hai. Yeh Uber ka private network map nahi hai, sirf Docker DNS ka idea hai.
en: A team like Uber can join two containers by name on a user-defined network. This is not a private network map from Uber. It is the Docker DNS idea.
:::

:::steps
title: Config
subtitle: Like Uber reading a config file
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
subtitle: Like Uber keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

Both containers are on the same user-defined network. api has no host publish. IPs are not shown, because they are not stable.

```bash demo-net.sh
docker network create demo-net
docker run -d --name web --network demo-net -p 127.0.0.1:8080:80 nginx:1.27
docker run -d --name api --network demo-net demo-api:1
```

Example output, not run in CI:

```output
demo-net
web
api
```

This curl runs inside the web container. localhost would be wrong here. The name api is right. The output is an example.

```bash curl-inside.sh
docker exec web curl -sS -o /dev/null -w "%{http_code}\n" http://api:8080/health
```

Example output, not run in CI:

```output
200
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Uber running one command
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
line: On a user-defined network, the container name is the DNS name. | Use this instead of memorizing an IP.
line: localhost inside a container is that container, not the other one. | Use this when a curl hits the wrong app.
line: Publish is the host port. The inside call uses the container port. | Use this when -p and the URL disagree.
line: I publish the edge and leave the database unpublished. | Use this as the small security rule.
line: Could not resolve host means the name is not on this network. | Use this to separate DNS from a refused connection.
line: I do not copy a container IP into config. | Use this after inspect.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Bridge.** Old tutorials used --link. That is legacy. In new code, use a user-defined network. docker network create demo-net creates a bridge. Give both containers --network demo-net. Then ping or curl api from inside web works, when api is listening. Do not memorize the IP. The IP can change when the container is recreated. The name stays. So do not write an IP in config. Write the name. docker network ls shows every network. The one named bridge is the default, separate from demo-net.
- **2. Publish.** -p 8080:80 can open 8080 on every interface. Other machines can reach the laptop if a firewall does not stop them. -p 127.0.0.1:8080:80 opens only loopback on that machine. Loopback is safer for a demo. In production a reverse proxy often listens on 80 or 443 and reaches the container over the inside network, without publishing the app port on the host. That is a later design. For now, understand -p: it is not a DNS name. It is a socket on the host.
- **3. Inspect and debug.** The Containers object of docker network inspect demo-net has names and IPs. If api is not in the list, it is not on the network. docker network connect demo-net api can join it later, without a recreate. Disconnect separates it. You can move a running container. It is still better to write --network on the new run so a compose file or a script does not forget. The IP in inspect is an example. Do not copy it into config.
- **4. A wrong assumption.** People copy an IP from inspect into application.properties. On the next deploy the IP changes and the app breaks. Keep an env variable API_BASE=http://api:8080. That name travels with the network. Baking an IP into a properties file in the image is two mistakes at once: environment inside a layer, and an unstable address. Use runtime -e. A name like the sample APP is enough. No real service-discovery product is required here.

## Practice Questions

1. How is a user-defined bridge better than the default bridge?

:::answer
**Answer:** The container name becomes a DNS name. You do not have to remember the IP.

1. docker network create demo-net creates the network.
2. --name sets the DNS name.
3. --link is legacy.
4. The IP can change on recreate.

**Edges:** The laptop does not know those names. It needs a publish.
:::

2. What is localhost inside a container?

:::answer
**Answer:** That same container, not the other container.

1. Call the other one by its name.
2. The inside port is not the left side of -p.
3. A host test uses the published port.
4. exec is the inside test.

**Edges:** Could not resolve host means the name is not on that network.
:::

3. What does -p 127.0.0.1:8080:80 hide?

:::answer
**Answer:** It keeps the publish on loopback of that machine, not on every interface.

1. A -p without an IP can be more open.
2. Do not open a demo database on 0.0.0.0.
3. Publish works only when the app is listening inside.
4. The app should bind to 0.0.0.0, not to 127.0.0.1, inside.

**Edges:** Do not assume host network on Docker Desktop matches a Linux server.
:::

4. When do you not want the host network?

:::answer
**Answer:** When you want to keep isolation. host shares ports and -p stops being useful.

1. Two containers cannot listen on the same port.
2. none removes the network.
3. Everyday work is a user-defined bridge.
4. A batch job that only reads files can use none.

**Edges:** An internal network hides the database from the outside.
:::

5. Why do you not put the inspect IP into config?

:::answer
**Answer:** A new container can take a new IP. The name stays stable.

1. Keep http://api:8080 in env.
2. Do not bake an IP into the image.
3. A restart policy does not make the IP stable.
4. connect can join a network later.

**Edges:** Do not rm the default bridge. Only your own network, such as demo-net.
:::

6. Why do you not publish the database?

:::answer
**Answer:** Only api should see it by name. The laptop or the Wi-Fi should not.

1. A public port is dangerous when the password is demo.
2. A loopback publish can be temporary.
3. Give -p only to web.
4. This is not a claim about a company firewall.

**Edges:** Outbound network from inside the container can also be turned off with none.
:::

## Assignment

Write two commands: create demo-net, then run nginx with the name web on that network, with a loopback publish, and a second container named api without a publish. In your own words, write which URL web would use for api inside, and which URL the laptop would use. If Docker is present, see both names in network inspect, and do not copy the IP anywhere. If Docker is not present, write the meaning of three errors: resolve failure, refused, and timeout. Do not scan a company network.

## Q&A

:::qa
How do containers find each other?
---
On a user-defined bridge, the container --name becomes a DNS name. web can call http://api:8080 when both are on that network and api is listening on 8080 inside. The default bridge does not give this DNS. --link is legacy.

The IP can change on recreate. Keep the name in config. The laptop does not know those names. It needs -p.
:::

:::qa
Why does localhost confuse people inside a container?
---
localhost belongs to that namespace. Another container is another namespace. curl localhost hits web itself. Write the other name separately. The port should be the inside one, not the host port from -p.

curl on the host checks the published port. docker exec is the inside check. Write down where the test ran. Could not resolve host is a name problem. Refused is a listener problem.
:::

:::qa
What is the difference between publish and DNS?
---
DNS is a name between containers. Publish is a socket on the host, from -p. -p 8080:80 joins host 8080 to container 80. 127.0.0.1:8080:80 opens only loopback.

Publish works when the app listens on 0.0.0.0 inside the container. A bind to 127.0.0.1 inside looks like a broken publish. The host network makes -p meaningless and lowers isolation.
:::

:::qa
Where do you put a database on the network?
---
On the same user-defined network, without publish, so api sees it by name and the laptop does not. A public port is worse when the password is demo. If you must, use a temporary publish only on 127.0.0.1.

internal: true closes the outward path. This is not a company firewall diagram. It is a small Docker rule: publish the edge, leave the database unpublished.
:::

:::qa
When are the host and none networks used?
---
host, on a Linux engine, gives the container the host ports. Isolation drops. On Docker Desktop the behavior can differ. none removes the network, for a batch job that only reads files.

Everyday work is a user-defined bridge. Do not delete the default bridge. rm demo-net only when no container is attached.
:::

:::qa
What is the order of network debug?
---
First, is the name in network inspect. Then curl that name from inside. A resolve failure is the wrong network. Refused is the port or the process. Timeout is the path.

Then check the published port from the host, as a separate test. Do not copy the IP. Keep the name in env. After a restart the name still works. The IP is not a promise.
:::

