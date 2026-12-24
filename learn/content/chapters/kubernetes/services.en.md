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

Because a pod IP changes with every new pod lifecycle, a client cannot rely on that address. A Service provides one stable name and one virtual IP, and it routes traffic to ready pods selected by label. Without a Service, you would have to update client config with every new pod IP. Interviewers commonly ask about `port`, `targetPort`, and `ClusterIP`. In a real job, you call another app by a short Service name inside the same namespace, and nobody bookmarks a pod IP.

## Definition

A Service (the English term is **Service**) is a stable network name and virtual IP placed in front of a set of pods. A selector such as `app: demo-web` matches pods carrying that label, and only ready pods are added to the Service's endpoints. Clients connect to the Service `port`, and traffic is forwarded to the container's `targetPort`—so even as pod IPs churn, the Service name and ClusterIP remain constant.

As a small example, a Service named `demo-web` with `port: 80`, `targetPort: 8080`, and selector `app: demo-web` lets clients call `http://demo-web` instead of putting pod IPs in config. This is just a sample rather than a company load balancer.

## How it works

### Port and targetPort

Suppose your app container listens on `8080`, while the Service exposes `80` so clients do not need to know the internal container port. Both numbers can be the same, but keeping them separate lets you change the container port without breaking the client URL. Here, `port` belongs to the Service and `targetPort` belongs to the container (which can be a port number or a named port; our sample uses a number).

If `targetPort` is wrong, clients still find the Service, but nothing on the pod is listening there and the connection is refused. Check the Service endpoints first, then verify the port the app actually listens on. Remember that `containerPort` on a Pod is still just documentation—the real routing comes from the Service ports, where `kube-proxy` (or its replacement dataplane) installs node rules so the virtual IP reaches ready pod IPs.

### Endpoints and DNS

`kubectl get endpoints demo-web` lists the ready pod IPs and their ports (newer clusters also use `EndpointSlice` for the same list of ready addresses). Whenever a pod becomes `NotReady`, it is removed from the list so traffic stops going to it—in a later chapter, you will see how readiness probes control this list. If only one pod is ready, all traffic goes there; if zero pods are ready, connections fail, because `replicas: 3` does not produce three endpoints until all three pods are ready.

Inside the same namespace, the short name `demo-web` is enough, while the full DNS name is `demo-web.default.svc.cluster.local`. From a different namespace, the short name will not find this Service, so you must use `demo-web.default` or the full name. Keep in mind that cluster DNS only works inside the cluster—your laptop cannot resolve it, and `kubectl port-forward` is a local debug tunnel rather than a production path (covered in the debugging chapter).

Setting `publishNotReadyAddresses: true` keeps `NotReady` pods in the endpoints list, though our sample omits it because everyday HTTP apps should only receive traffic when ready. If your selector has a typo, the Service object still exists, but its endpoints remain empty because `app: demo-web` must match the Deployment's pod template labels.

### ClusterIP, NodePort, and LoadBalancer

If you omit `type`, Kubernetes defaults to `ClusterIP`, which is a virtual IP reachable only inside the cluster for pod-to-pod communication. Our sample uses `ClusterIP`, and the address shown in `kubectl get svc` is simply a cluster-assigned sample rather than a public company IP.

`NodePort` opens a high port on every node—usually in the `30000`–`32767` range—with a `ClusterIP` still sitting behind it. You can pin a specific port like `nodePort: 30080` or omit it to let the cluster choose one. This is handy in a lab when you want to reach an app via a node IP and port in a browser, but opening an extra port on every node is usually undesirable in production for private services.

`LoadBalancer` requests an external address from a cloud provider, so on a laptop with no cloud controller, `EXTERNAL-IP` stays `Pending`—that is expected rather than an error. A headless Service sets `clusterIP: None` so there is no virtual IP and DNS returns pod IPs directly, which some stateful apps need. Our sample uses `ClusterIP` because `demo-web` needs a single stable address.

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

Guess why the CLUSTER-IP column is not empty before you read the output.

```output
NAME       TYPE        CLUSTER-IP    EXTERNAL-IP   PORT(S)   AGE
demo-web   ClusterIP   10.96.12.20   <none>        80/TCP    15s
```

`10.96.12.20` is a sample shape. Your cluster can assign a different address. EXTERNAL-IP is `<none>` because the type is ClusterIP. Do not treat these numbers as a public address.

Endpoints fill in when ready pods match the label.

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
