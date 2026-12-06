---
title: Services
slug: services
section: kubernetes
code: none
description: "A Service gives pods a stable name and a virtual IP. The selector chooses ready pods by labels."
tags: [kubernetes, service, clusterip]
---

## Introduction

A Service is a stable address in front of pods. The pod IP keeps changing. The Service name and ClusterIP stay. The selector app: menu-api chooses pods that have that label. Only ready pods enter the endpoints, unless you set publishNotReadyAddresses. Port 80 is the Service port. targetPort 8080 is the container port. The client talks to port 80 on the Service. kube-proxy, or the dataplane that replaces it, programs rules on the node so that virtual address reaches ready pod IPs. This is not a company load balancer number.

In the same namespace the short name menu-api is enough. The full name is menu-api.default.svc.cluster.local. From another namespace the short name does not resolve. type ClusterIP stays inside the cluster. NodePort opens a high port on every node. LoadBalancer asks a cloud for an outside address. On a laptop with no provider it stays Pending. A headless Service sets clusterIP to None and gives pod DNS directly. The sample is ClusterIP. Do not invent an external IP. kubectl get svc shows the address the cluster assigned.

## 1. A stable address

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: A stable address
subtitle: Like Zomato showing A stable address
nodes: Port | Target | Name
captions: front | pod | http
pill: ok | focus
step: 1. Port | port is the client's number. | focus: 0
step: 2. Target | targetPort is the container's number. | focus: 1
step: 3. Name | The port name can be used later by an Ingress. | focus: 2
:::

### 1.1 port and targetPort

:::steps
title: port and targetPort
subtitle: Like Zomato and port and targetPort
nodes: Port | Target | Name
captions: front | pod | http
pill: ok | focus
step: 1. Port | port is the client's number. | focus: 0
step: 2. Target | targetPort is the container's number. | focus: 1
step: 3. Name | The port name can be used later by an Ingress. | focus: 2
:::

The app listens on 8080, as in the Docker chapter for non-root. The Service shows 80 so the client does not have to remember the container port. They can also be the same. Keeping them apart is useful because you can change the container port without changing the client URL. targetPort can be a number or a name. The sample is a number. A wrong targetPort feels like connection refused: the Service was found, and nobody is listening on the pod. If endpoints are empty, the selector or readiness is wrong. Look at endpoints first, then the app.

kubectl get endpoints menu-api shows pod IPs. Newer clusters also have an EndpointSlice. The idea is the same: a list of ready addresses. A NotReady pod leaves the list. Traffic does not go there. This will connect to the probe chapter. For now, remember the Service spreads load onto ready pods, not onto every pod. If only one pod is ready, all traffic goes there. If zero are ready, the connection fails. A replica count of 3 does not mean three endpoints until all three are ready.

### 1.2 DNS

:::steps
title: DNS
subtitle: Like Zomato and DNS
nodes: Short | Full | Head
captions: ns | fqdn | none
pill: ok | focus
step: 1. Short | The short name works in the same namespace. | focus: 0
step: 2. Full | The full name includes the namespace. | focus: 1
step: 3. Head | Headless None gives pod names directly. | focus: 2
:::

From a pod, curl http://menu-api goes to port 80 on the Service, then to 8080 on some ready pod. You do not write a pod IP. DNS is inside the cluster. The laptop does not know that name, unless you port-forward. port-forward is for debug, not a production path. kubectl port-forward svc/menu-api 8080:80 joins the laptop's 8080 to the Service's 80. This is not an Ingress. It is your local tunnel. When you close it, the URL dies.

clusterIP: None is headless. There is no virtual IP. DNS returns pod IPs. Stateful apps sometimes want this. The sample uses ClusterIP, because the menu API wants one address. Do not mix the two. If you write None, a client that expected one IP can break. get svc will show CLUSTER-IP None. That is not a bug if you wrote it on purpose. The sample omits the field, so the default is ClusterIP.

## 2. Types

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Types
subtitle: Like Zomato showing Types
nodes: In | Vip | Ready
captions: only | fake | only
pill: ok | focus
step: 1. In | ClusterIP is only inside the cluster. | focus: 0
step: 2. Vip | The IP is virtual, not one pod's. | focus: 1
step: 3. Ready | It goes only to ready pods. | focus: 2
:::

### 2.1 ClusterIP

:::steps
title: ClusterIP
subtitle: Like Zomato and ClusterIP
nodes: In | Vip | Ready
captions: only | fake | only
pill: ok | focus
step: 1. In | ClusterIP is only inside the cluster. | focus: 0
step: 2. Vip | The IP is virtual, not one pod's. | focus: 1
step: 3. Ready | It goes only to ready pods. | focus: 2
:::

An address like 10.96.0.12 comes from the cluster service range. It is not your laptop's address. Ping to it often fails, because it is a kube-proxy rule, not always a real interface. curl from inside the cluster. Do not curl it directly from the laptop and say the Service is broken. Use port-forward. The sample IP is an example. Your cluster can give another range. Do not treat it as a company network map.

Session affinity ClientIP can stick one client to one pod. The default is None, so each connection can land on a different pod. None is fine for a stateless app. If the session lives in local memory, you want affinity, but it is better to keep the session outside, in Redis or a token. The sample does not write affinity. In an interview, say the default: the Service spreads load across ready pods, and sticky only when you write it.

### 2.2 NodePort and LoadBalancer

:::steps
title: NodePort and LoadBalancer
subtitle: Like Zomato and NodePort and LoadBalancer
nodes: Node | Lb | Pend
captions: high | cloud | lap
pill: ok | focus
step: 1. Node | NodePort opens a high port on every node. | focus: 0
step: 2. Lb | LoadBalancer asks the cloud for an address. | focus: 1
step: 3. Pend | Without a provider it stays Pending. | focus: 2
:::

type: NodePort gives a nodePort in 30000-32767 along with the CLUSTER-IP. You can hit that port on any node, and kube-proxy reaches a pod. This is useful in dev or on bare metal. Opening a port on every node should be a deliberate security choice. On a laptop, kind does not reach the node IP without extra setup. The sample stays ClusterIP so you learn inside DNS first. Use NodePort when you want to test from outside without an Ingress.

type: LoadBalancer asks a cloud controller for an EXTERNAL-IP. On minikube or kind it can stay <pending> forever. That is not a bug. There is no provider. An extra tool such as minikube tunnel can give an IP. Do not make that part of the sample. In an interview, say: LoadBalancer when you want TCP from outside the cluster and you have a cloud. HTTP host routing is the job of an Ingress, the next chapter. A Service is L4. An Ingress is L7.

## 3. Selector bugs

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Selector bugs
subtitle: Like Zomato showing Selector bugs
nodes: Lab | Ready | Ns
captions: same | in | same
pill: ok | focus
step: 1. Lab | The selector and the pod label must be the same. | focus: 0
step: 2. Ready | The pod must be ready. | focus: 1
step: 3. Ns | The namespace must be the same. | focus: 2
:::

### 3.1 Empty endpoints

:::steps
title: Empty endpoints
subtitle: Like Zomato and Empty endpoints
nodes: Lab | Ready | Ns
captions: same | in | same
pill: ok | focus
step: 1. Lab | The selector and the pod label must be the same. | focus: 0
step: 2. Ready | The pod must be ready. | focus: 1
step: 3. Ns | The namespace must be the same. | focus: 2
:::

The most common bug is a label typo. The Service says app: menu and the pod says app: menu-api. Endpoints are empty. get pods -l app=menu is empty. get pods -l app=menu-api shows three pods. Make the selector match the pod label, or the reverse. The Deployment template labels must be the same too, from the previous chapter. One string in three places: the template, the deploy selector, and the service selector. One wrong place means no traffic while the pods look running. That feels very confusing. Catch it from the endpoints.

If it is not ready, it does not enter the endpoints, even with the right label. A failing readiness probe does this. Without a probe yet, a container is treated as ready once it starts. In CrashLoop it does not stay ready. So endpoints 0 and pods 3 can happen together. Pod status first, then endpoints. Applying the Service again does not fix this bug when the pods themselves are not ready.

### 3.2 The wrong port

:::steps
title: The wrong port
subtitle: Like Zomato and The wrong port
nodes: 80 | 8080 | Name
captions: svc | pod | dns
pill: ok | focus
step: 1. 80 | The client uses the Service port. | focus: 0
step: 2. 8080 | The pod listens on targetPort. | focus: 1
step: 3. Name | Do not write the ClusterIP in the URL. | focus: 2
:::

If the client writes http://menu-api:8080 and the Service port is 80, the connection fails. Inside, the target is 8080. Outside, it is 80. Remember left and right from Docker -p. Here port is like the left side and targetPort is like the right side. Document it so the team uses one number. The port name http lets an Ingress join by name instead of by number. The sample name is http. With two ports the name becomes necessary. With one port the name is still good.

An ExternalName Service gives a cluster name to an outside DNS name, without a selector. It is like a CNAME. It is not in the sample. Use it when you want to name a service outside the cluster from the inside. Better than a hard-coded IP, and it is still a dependency. In an interview, remember three types: ClusterIP, NodePort, LoadBalancer, and headless separately. ExternalName is a fourth, used less. Make ClusterIP solid first.

## 4. Daily use

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Daily use
subtitle: Like Zomato showing Daily use
nodes: File | Get | Ep
captions: svc | ip | pods
pill: ok | focus
step: 1. File | service.yaml is a separate file. | focus: 0
step: 2. Get | get svc shows the CLUSTER-IP. | focus: 1
step: 3. Ep | get endpoints shows the pods. | focus: 2
:::

### 4.1 Apply

:::steps
title: Apply
subtitle: Like Zomato and Apply
nodes: File | Get | Ep
captions: svc | ip | pods
pill: ok | focus
step: 1. File | service.yaml is a separate file. | focus: 0
step: 2. Get | get svc shows the CLUSTER-IP. | focus: 1
step: 3. Ep | get endpoints shows the pods. | focus: 2
:::

kubectl apply -f service.yaml creates the Service even if the pods are not there yet. Endpoints fill in later when pods are ready. Order: Deployment first or Service first, both work. Empty endpoints at the start are normal. Empty forever is a label bug. get svc shows TYPE and PORT. CLUSTER-IP should not be None. External-IP is empty on type ClusterIP. That is not a missing cloud. The type itself is inside-only.

Deleting the Service does not kill the pods. It only removes the address. The pods keep running and the client cannot reach the name. The reverse: deleting the Deployment removes the pods and the Service remains with empty endpoints. The two objects have separate lives. That is why the files are separate. In debug, get both. Do not assume that one being fine means the other is fine.

### 4.2 What it is not

:::steps
title: What it is not
subtitle: Like Zomato and What it is not
nodes: Ing | Pod | Pub
captions: later | ip | care
pill: ok | focus
step: 1. Ing | HTTP host routing is an Ingress. | focus: 0
step: 2. Pod | A pod IP is not a Service. | focus: 1
step: 3. Pub | Do not open every Service to the outside. | focus: 2
:::

A Service takes TCP or UDP to pods. It does not understand the URL path /api. The path is the job of an Ingress or of the app. That is why the next chapter is Ingress. Turning a Service into LoadBalancer can open everything to the internet when a cloud is present. Keep an inside API as ClusterIP. Outside, only what really must be outside. Do not give a demo-password database a NodePort. That is the same rule as in Docker.

The exact kube-proxy mode can be iptables or IPVS. You do not need to memorize the mode. You need the result: a virtual address, ready pods, rules on the node. A newer dataplane gives the same result. In an interview, say the behavior more than the tool name. The CLUSTER-IP in the sample output is an example. Your cluster's IP will differ. Do not call it a company network in a screenshot.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com
hi: Ek team jaise Zomato Service se pods ko ek stable address de sakti hai. Yeh Zomato ka private IP nahi hai, sirf Service ka idea hai.
en: A team like Zomato can give pods a stable address with a Service. This is not a private IP from Zomato. It is the Service idea.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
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
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

port 80 is the client's. targetPort 8080 is the container's. The type is ClusterIP, not an outside IP. The selector matches the Deployment label.

```yaml service.yaml
apiVersion: v1
kind: Service
metadata:
  name: menu-api
spec:
  type: ClusterIP
  selector:
    app: menu-api
  ports:
    - name: http
      port: 80
      targetPort: 8080
```

Example output, not run in CI:

```output
service/menu-api created
```

The CLUSTER-IP is an example. Endpoints are ready pod IPs. Empty endpoints are a label or readiness problem.

```bash get-svc.sh
kubectl apply -f service.yaml
kubectl get svc menu-api
kubectl get endpoints menu-api
```

Example output, not run in CI:

```output
service/menu-api created
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
menu-api   ClusterIP   10.96.0.12    <none>        80/TCP    15s
NAME       ENDPOINTS
menu-api   10.0.0.21:8080,10.0.0.22:8080,10.0.0.23:8080
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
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
line: A Service is a stable name in front of pods whose IPs change. | Use this as the definition.
line: The selector only sends traffic to ready pods. | Use this when endpoints are empty.
line: port is what the client uses. targetPort is what the container listens on. | Use this when the URL has the wrong number.
line: ClusterIP stays inside the cluster. My laptop needs port-forward. | Use this when ping to the Service fails.
line: A Pending LoadBalancer on a laptop means there is no cloud provider. | Use this so nobody treats it as a broken Service.
line: I keep the inside API as ClusterIP and do not publish the database. | Use this as the exposure rule.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A stable address.** The app listens on 8080, as in the Docker chapter for non-root. The Service shows 80 so the client does not have to remember the container port. They can also be the same. Keeping them apart is useful because you can change the container port without changing the client URL. targetPort can be a number or a name. The sample is a number. A wrong targetPort feels like connection refused: the Service was found, and nobody is listening on the pod. If endpoints are empty, the selector or readiness is wrong. Look at endpoints first, then the app.
- **2. Types.** An address like 10.96.0.12 comes from the cluster service range. It is not your laptop's address. Ping to it often fails, because it is a kube-proxy rule, not always a real interface. curl from inside the cluster. Do not curl it directly from the laptop and say the Service is broken. Use port-forward. The sample IP is an example. Your cluster can give another range. Do not treat it as a company network map.
- **3. Selector bugs.** The most common bug is a label typo. The Service says app: menu and the pod says app: menu-api. Endpoints are empty. get pods -l app=menu is empty. get pods -l app=menu-api shows three pods. Make the selector match the pod label, or the reverse. The Deployment template labels must be the same too, from the previous chapter. One string in three places: the template, the deploy selector, and the service selector. One wrong place means no traffic while the pods look running. That feels very confusing. Catch it from the endpoints.
- **4. Daily use.** kubectl apply -f service.yaml creates the Service even if the pods are not there yet. Endpoints fill in later when pods are ready. Order: Deployment first or Service first, both work. Empty endpoints at the start are normal. Empty forever is a label bug. get svc shows TYPE and PORT. CLUSTER-IP should not be None. External-IP is empty on type ClusterIP. That is not a missing cloud. The type itself is inside-only.

## Practice Questions

1. Why is a Service better than a pod IP?

:::answer
**Answer:** The pod IP changes when the pod dies. The Service name and ClusterIP stay.

1. The selector chooses pods by labels.
2. Only ready pods enter the endpoints.
3. The client uses the name.
4. The laptop does not get that DNS without port-forward.

**Edges:** A replica count of 3 does not make three endpoints until they are ready.
:::

2. What is the difference between port and targetPort?

:::answer
**Answer:** port is the client's number on the Service. targetPort is the number the container listens on.

1. The sample uses 80 and 8080.
2. The client should use 80.
3. A wrong target feels like refused.
4. The port name helps an Ingress.

**Edges:** Like Docker -p, the left and the right are different audiences.
:::

3. What is the first reason for empty endpoints?

:::answer
**Answer:** The label does not match, or the pod is not ready.

1. Check the string with get pods -l.
2. The same label should be in three places.
3. CrashLoop does not stay ready.
4. Applying the Service again does not make pods ready.

**Edges:** A different namespace also makes endpoints look empty.
:::

4. Why does LoadBalancer stay Pending on a laptop?

:::answer
**Answer:** No cloud controller assigns an external address.

1. This is not a bug.
2. ClusterIP is enough for the inside.
3. NodePort opens a high port on every node.
4. HTTP host routing is the job of an Ingress.

**Edges:** Ping to the ClusterIP can fail. curl from inside.
:::

5. When do you want a headless Service?

:::answer
**Answer:** When you want pod DNS directly, not a virtual IP.

1. You write clusterIP None.
2. The sample uses ClusterIP for the menu API.
3. Stateful apps sometimes want headless.
4. get svc shows None.

**Edges:** A client that expects one IP can break on None.
:::

6. Why does deleting a Service not kill the pods?

:::answer
**Answer:** They are separate objects. The Service is only the address.

1. Deleting the Deployment removes the pods.
2. The Service can remain with empty endpoints.
3. Keep separate files.
4. get both during debug.

**Edges:** Do not open every Service to the outside. Keep an inside API as ClusterIP.
:::

## Assignment

Write service.yaml: name menu-api, type ClusterIP, selector app menu-api, port 80, targetPort 8080, name http. If you have a local cluster, apply it and write get svc and get endpoints. If endpoints are empty, check the label. If there is no cluster, write the difference between port and targetPort and the reason a LoadBalancer stays Pending. Do not invent an outside IP.

## Q&A

:::qa
What does a Service keep stable?
---
The name and the ClusterIP. The pod IP changes. The selector chooses pods by labels and keeps only ready addresses in the endpoints. The client uses the short name in the same namespace.

kube-proxy or a newer dataplane sends that virtual address to pod IPs. You do not need to memorize the mode. Remember the behavior. The laptop does not know that DNS without port-forward.
:::

:::qa
Why are port 80 and targetPort 8080 different?
---
80 is the client's number on the Service. 8080 is what the container listens on. You can change the container port without changing the client. The wrong side fails the connection.

Think left and right like Docker -p. The port name http later lets an Ingress join by name. Do not write the ClusterIP in the client URL. Write the name.
:::

:::qa
What do you check when endpoints are empty?
---
First the label string in three places: the deploy selector, the template, and the service selector. Then whether the pod is Ready or in CrashLoop. Then the namespace. Applying the Service again does not make it ready.

See the filter with get pods -l. An empty list is a typo. If pods show and endpoints are empty, it is readiness. Empty for a few seconds at the start is normal.
:::

:::qa
When do you use ClusterIP, NodePort, and LoadBalancer?
---
ClusterIP is for the inside. NodePort is a high port on every node, for bare metal or simple dev. LoadBalancer is outside TCP from a cloud. On a laptop LoadBalancer can stay Pending. There is no provider.

HTTP host and path are an Ingress. Do not open every service to the outside. Do not give a database a NodePort. Headless None is separate, direct pod DNS.
:::

:::qa
Why is port-forward not a production path?
---
It is a tunnel from your laptop to the Service. When you close it, the URL dies. Fine for debug. Not for other users.

A ClusterIP is not proved by ping. curl from a pod inside, or use port-forward. ExternalName is a name for outside DNS, and it is not in the sample.
:::

:::qa
Why are Service delete and Deployment delete different?
---
A Service removes the address and leaves the pods. A Deployment removes the pods and can leave the Service empty. Their lives are separate, so the files are separate.

get both during debug. Do not assume the other is fine because one is fine. There is no --- in this course's YAML. Run two applies.
:::

