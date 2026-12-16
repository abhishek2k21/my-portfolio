---
title: "Services"
slug: services
section: kubernetes
description: "A Service gives pods one stable name and a virtual IP. The selector chooses ready pods by label."
tags: ["kubernetes", "service", "clusterip"]
code: none
template: concept
---

## Why it matters

A pod IP changes with every new life, so a client cannot keep that address. A Service gives one name and one virtual IP, and it chooses ready pods by label. Without a Service you would copy each new pod IP into config. An interviewer asks about `port`, `targetPort`, and ClusterIP. Where you'll see this in a real job is a short name inside the same namespace, and a pod IP that nobody bookmarks.

## Definition

A Service is a stable name and a virtual IP in front of pods. That is the English term. A selector, such as `app: demo-web`, chooses pods that carry that label. Only ready pods join the endpoints. The client talks to the Service port. That traffic goes to the container `targetPort`. The pod IP keeps changing. The Service name and the ClusterIP stay.

A tiny example: name `demo-web`, `port: 80`, `targetPort: 8080`, selector `app: demo-web`. The client uses `http://demo-web`. It does not put the pod IP in config. This is a sample. It is not a company load balancer.

## How it works

### Port and targetPort

The app container listens on `8080`. The Service shows `80`, so the client does not have to remember the container port. The two numbers can match. Keeping them apart helps because the container port can change while the client URL stays. `port` belongs to the Service. `targetPort` belongs to the container. `targetPort` can be a number or a named port. The sample uses a number.

A wrong `targetPort` still finds the Service, but nothing on the pod is listening. The client sees a refused connection. Read endpoints first, then the port the app listens on. `containerPort` is still only a note. The real mapping comes from the Service ports. kube-proxy, or the dataplane that replaces it, installs rules on the node so the virtual address reaches ready pod IPs.

### Endpoints and DNS

`kubectl get endpoints demo-web` shows ready pod IPs, with the port. Newer clusters also have an EndpointSlice. The idea is the same: a list of ready addresses. A NotReady pod leaves the list. Traffic does not go there. A readiness probe will control this list in a later chapter. For now, the Service sends load to ready pods, not to every pod. If only one pod is ready, all traffic goes there. If zero are ready, the connection fails. `replicas: 3` does not mean three endpoints until all three are ready.

Inside the same namespace the short name `demo-web` is enough. The full name is `demo-web.default.svc.cluster.local`. From another namespace the short name does not find this Service. Write the full name, or `demo-web.default`. This DNS lives inside the cluster. Your laptop does not know the name. `kubectl port-forward` is a local tunnel, not the production path. That belongs to the debug chapter.

`publishNotReadyAddresses: true` keeps NotReady pods on the list. The sample does not set it. An everyday HTTP app wants only ready pods. A wrong selector leaves endpoints empty. That is not the same as a missing Service. The object exists, the backends do not. The label `app: demo-web` must match the Deployment template.

### ClusterIP, NodePort, and LoadBalancer

Omit `type` and you get ClusterIP. A ClusterIP is a virtual address only inside the cluster. Pods call each other with it. The sample uses this type. Do not invent an external IP. The CLUSTER-IP from `kubectl get svc` is a sample shape the cluster assigned, not a company public address.

NodePort opens a high port on every node, usually in the range `30000` to `32767`. A ClusterIP still exists behind it. `nodePort: 30080` pins the port. Omit the field and the cluster picks one. This is for a lab, when you open a node IP and that port in a browser. Opening an extra port on every node is usually wrong in production. Do not put NodePort on a service that should stay private.

LoadBalancer asks a cloud provider for an address outside the cluster. On a laptop with no provider, EXTERNAL-IP stays Pending. Do not read that as a failure when no cloud controller exists. A headless Service sets `clusterIP: None`. There is no virtual IP. DNS returns pod IPs directly. Some stateful apps want that. The sample is ClusterIP, because `demo-web` needs one address. Write `None` on purpose, not as a typo.

| | ClusterIP | NodePort |
| --- | --- | --- |
| What it is | A virtual IP inside the cluster | A high port on every node, plus a ClusterIP |
| Syntax | Omit `type`, or set `ClusterIP` | `type: NodePort` |
| When to use | Pod to pod, the daily app | A lab that must open a node port |
| Speed or memory | kube-proxy rules, no extra public IP | A port in `30000`–`32767` on every node |
| Common pitfall | Laptop DNS does not know the cluster name | Opening a private app to the outside |

Choose ClusterIP for daily app-to-app calls, because the name stays stable inside the cluster and you do not open an extra port on every node.

## Example

This Service sends port `80` to the container port `8080`. The selector is `app: demo-web`. Type is omitted, so the Service is ClusterIP. Do not apply it to a company cluster. kubectl is not running here.

```yaml service.yaml
apiVersion: v1
kind: Service
metadata:
  name: demo-web
spec:
  selector:
    app: demo-web
  ports:
    - name: http
      port: 80
      targetPort: 8080
```

Guess why the CLUSTER-IP column is not empty before you read the output. The text below is example output, not a live cluster.

```output
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
demo-web   ClusterIP   10.96.12.20   <none>        80/TCP    15s
```

`10.96.12.20` is a sample shape. Your cluster can assign a different address. EXTERNAL-IP is `<none>` because the type is ClusterIP. Do not treat these numbers as a public address.

Endpoints fill in when ready pods match the label. The text below is example output. kubectl is not running here.

```output
NAME       ENDPOINTS
demo-web   10.244.0.8:8080,10.244.0.9:8080
```

Port `8080` is the targetPort, not the Service port `80`. Two addresses mean two ready pods. A third pod that is not ready yet stays off the list. `10.244.0.8` is a sample pod IP, not a company node.

Try it yourself. The Service shows up in `get`, but endpoints are empty. What do you check first?

:::answer
Compare the selector with the pod labels. `app: demo-web` must be on both, in the same namespace. Then see whether the pods are Ready. A NotReady pod is not on the list. Check `targetPort` only after endpoints exist and the client gets connection refused.
:::

## Common mistakes

- Swapping `port` and `targetPort`. The client uses the Service port. The container listens on `targetPort`.
- A typo in the selector, such as `app: demo` when pods are `app: demo-web`. The Service exists and the endpoints stay empty.
- Giving the client a pod IP. The address changes on the next pod life, and the Service goes unused.
- Setting `type: NodePort` on a private app. A high port opens on every node.
- Expecting laptop DNS to resolve the cluster name, or reading a Pending LoadBalancer as a company public IP.

## Summary

- **Name.** The Service name and ClusterIP stay. The pod IP can change every life.
- **Selector.** Ready pods with the matching label join endpoints. A wrong label leaves an empty list.
- **Ports.** `port` is the client port. `targetPort` is the container port. They can differ.
- **ClusterIP.** The default type stays inside the cluster. The short DNS name works in the same namespace.
- **NodePort.** It opens a high port on every node. That is for a lab, not for a private app.

The next chapter, Ingress, sends an HTTP host and path to this Service.

## Practice

1. Why can the client get connection refused even after the Service is found?

:::answer
The Service `port` can be right while `targetPort` is wrong. The virtual IP answers, but the container is not listening on that port. The port in the endpoints list is the `targetPort`. Whether the container listens there is a separate check. If endpoints are empty, look at the selector and Ready status before you blame a refused connection.
:::

2. Why does `demo-web` work in the same namespace and fail from another namespace?

:::answer
Cluster DNS resolves the short name inside that namespace. The full name is `demo-web.default.svc.cluster.local`. From another namespace the short name looks for a different Service, or finds nothing. Write the full name there. A laptop does not use this DNS. `port-forward` is a debug tunnel, not the daily client path.
:::

## Interview Q&A

:::qa
What is the difference between ClusterIP and NodePort?
---
ClusterIP is a virtual address inside the cluster. Pods call each other by that name. The IP does not open from outside. NodePort opens a high port on every node, usually from `30000` to `32767`, and it still keeps a ClusterIP. ClusterIP is enough for daily app-to-app calls. NodePort is for a lab. On a private service, NodePort opens an extra surface.
:::

:::qa
Why are `port` and `targetPort` different?
---
`port` is the number the client uses on the Service. `targetPort` is the number the container listens on. Both can be `80`. Keeping them apart lets the container port change while the client URL stays. A wrong `targetPort` still finds the Service and then returns connection refused. The endpoints list shows the target port, not the Service port.
:::

:::qa
What do you check when endpoints are empty?
---
First match the selector to the pod labels, in the same namespace. If one side says `app: demo-web` and the other says `app: web`, the list stays empty while `get` still shows the Service. Then check Ready. A NotReady pod is not an endpoint. With zero ready pods the connection fails. `replicas: 3` does not create three endpoints by itself.
:::

:::qa
Why not give the client a pod IP?
---
A pod is ephemeral. After delete, crash, or a node reboot, a new pod gets a new IP. The Service name and ClusterIP stay, and kube-proxy sends traffic to ready pods. The client writes `http://demo-web`, not a `10.244` address. A laptop does not know that DNS name. Inside the cluster, the short name is enough in the same namespace.
:::
