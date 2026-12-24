---
title: "Ingress"
slug: ingress
section: kubernetes
description: "An Ingress sends an HTTP host and path to a Service. Without a controller the object carries no traffic."
tags: ["kubernetes", "ingress", "http"]
code: none
template: concept
---

## Why it matters

Inside the cluster, a Service name is enough, but from outside, a client needs a host and a path such as `shop.example.com/api`. An Ingress is the HTTP routing rule that maps that incoming request to the right Service name. Without it, you would have to expose a separate public port for every app. Interviewers ask about host rules, path matching, and how the ingress controller works. In a real job, you use one host with multiple paths pointing to different Services, while each Service still selects the underlying pods.

## Definition

An Ingress (the English term is **Ingress**) is the Kubernetes object that routes external HTTP and HTTPS requests to a Service by host and path. It does not replace the Service: the Service still selects pods by label, while the Ingress simply says which Service port should receive traffic for a given host and path. Without an ingress controller running in the cluster, the Ingress object sits idle and no traffic arrives.

As a small example, a rule for host `shop.example.com` and path `/api` with `pathType: Prefix` forwards traffic to backend Service `demo-web` on port `80`. Here, `example.com` is a standard documentation domain, not a real company site.

## How it works

### Host, path, and pathType

Each rule defines a `host` and a list of `http.paths` (our sample keeps one host and one path for clarity). With `pathType: Prefix`, `/api` matches any path starting with `/api`, including `/api/orders`, whereas `Exact` matches only `/api` itself. Because `ImplementationSpecific` delegates matching behavior to whichever controller is installed, our sample uses `Prefix`. If both `Exact` and `Prefix` rules exist, `Exact` is typically checked first, though the exact precedence depends on the controller.

If you leave `host` empty, many controllers accept any `Host` header, so it is better to specify the host explicitly in demos. One Ingress can hold multiple rules—for instance, sending `/api` to an API Service and `/` to a frontend Service—though our sample uses one rule so the mapping stays clear.

Notice that `backend.service.name` is the Service name rather than a pod name, and `backend.service.port.number` is the Service `port` rather than the container `targetPort`. If the Service listens on `80` and forwards to `8080`, write `80` in the Ingress; writing `8080` sends the proxy to the wrong port.

### No controller means no traffic

An Ingress YAML file only declares the desired routing rule; an **ingress controller** (running as a pod, such as nginx or a cloud controller) is the program that reads that object and builds the actual proxy configuration. Without a controller, `kubectl get ingress` will still list the object, but `ADDRESS` stays empty because no proxy is applying the rule.

When multiple controllers are installed in a cluster, `ingressClassName` specifies which one should handle the object. If you omit it, a default controller may pick it up depending on cluster setup, so check the class before a demo—the wrong class will cause the rule to be ignored silently. Remember that the external IP comes from the controller's Service or LoadBalancer, not from the Ingress object itself.

TLS certificates are stored in a Secret (covered in the next chapter). We omit the TLS block here so you can focus purely on the HTTP routing shape first.

### The Service is still in the middle

When a client opens `shop.example.com/api`, the controller forwards the request to Service `demo-web` on port `80`, and the Service routes it to ready pods on `targetPort`. Because the Ingress never selects pods by label directly, empty Service endpoints can still cause a `502` error even when your Ingress rule is completely valid. Always check the Service and its endpoints first, then check the Ingress rule.

A wrong path usually causes the controller to return `404` before the request ever reaches your app, and a wrong host fails to match the rule. `kubectl describe ingress` shows the backend name, port, and events indicating whether the controller accepted the rule (`kubectl` is not running in this sample, so the output shown is an example).

Putting multiple apps under one host works well as long as their paths differ, but never assign the same path to two different backends or the controller will only route to one of them. Every new path or host gets its own rule, and you should never put a pod IP directly in an Ingress.

| | Ingress | Service |
| --- | --- | --- |
| What it is | An HTTP rule for host and path | A stable name and virtual IP for pods |
| Syntax | `networking.k8s.io/v1`, `rules` | `v1`, `selector`, `ports` |
| When to use | One host and many paths from outside | Pod to pod inside the cluster |
| Speed or memory | The controller proxy, one entry | kube-proxy to ready pod IPs |
| Common pitfall | No controller, so no traffic | Expecting a Service to route by host |

Keep both: Ingress in front and Service behind, because the Ingress does not choose pods and the Service does not build an outside URL by host.

## Example

This Ingress sends `/api` to Service `demo-web` on port `80`. `pathType` is Prefix. There is no class and no TLS. `shop.example.com` is a documentation host. Do not apply it to a company cluster. kubectl is not running here.

```yaml ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: demo-web
spec:
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: demo-web
                port:
                  number: 80
```

Guess why ADDRESS can stay empty before you read the output.

```output
NAME       CLASS    HOSTS               ADDRESS   PORTS   AGE
demo-web   <none>   shop.example.com    <none>    80      10s
```

CLASS `<none>` means this file sets no class. ADDRESS `<none>` means no controller has given an address. The object exists. Traffic arrives when a controller reads the rule.

The backend port is the Service port `80`, not the container port `8080`.

```output
Host: shop.example.com
Path: /api
Backend: demo-web:80
```

`demo-web:80` is the Service port. The controller proxies to that. The Service then goes to ready pods on `8080`. The pod IP is not in this output.

Try it yourself. Why does the browser still fail after the YAML is valid, when no controller is running?

:::answer
An Ingress object only stores the rule. A controller turns that rule into proxy config. With no controller pod, ADDRESS stays empty and no request reaches the Service. Check the controller first, then the Service endpoints, then the path.
:::

## Common mistakes

- Applying an Ingress with no controller. The object shows up, ADDRESS stays empty, and no traffic flows.
- Writing the container port `8080` as the backend port. The Ingress needs the Service `port`, here `80`.
- Setting `pathType: Exact` when `/api/orders` should match too. Exact takes only `/api`. Prefix also takes the longer path.
- Treating the Ingress as a pod selector. Labels live on the Service. The Ingress only stores the Service name.
- Replacing `shop.example.com` with a real company host. The sample is a documentation domain.

## Summary

- **Rule.** Host and path say which HTTP request goes to which Service.
- **pathType.** Prefix takes paths that start with `/api`. Exact takes only that path.
- **Backend.** `service.name` and `port.number` belong to the Service, not to the container port.
- **Controller.** Without a controller the object sits idle. ADDRESS appears when a controller applies the rule.
- **Service.** The Ingress does not select pods. Empty endpoints fail the request even when the rule is right.

The next chapter, ConfigMaps and Secrets, keeps config and tokens outside the image.

## Practice

1. `/api/orders` should work and the path is only `/api`. Why does `Exact` fail and `Prefix` not?

:::answer
Exact matches only the path you wrote, so `/api/orders` is a different path and the rule does not apply. Prefix takes paths that start with `/api`, so `/api/orders` can match. The sample uses Prefix. ImplementationSpecific depends on the controller, so do not use it here.
:::

2. The Ingress is in `get`, and the Service exists, but the client still sees `502`. Why?

:::answer
The Ingress uses the Service name and does not choose pods itself. Empty Service endpoints mean no ready pod behind the proxy. Check the selector, Ready status, and `targetPort`. If ADDRESS is empty, look at the controller before you debug `502`.
:::

## Interview Q&A

:::qa
What is the difference between an Ingress and a Service?
---
A Service gives pods a stable name and a virtual IP, by selector. An Ingress sends an HTTP host and path to that Service. The Ingress does not read pod labels. Without a Service, the Ingress has no backends. Without an Ingress, a name inside the cluster is enough, and an outside host and path are missing. The two run together.
:::

:::qa
Why does an Ingress do nothing without a controller?
---
The YAML is only the desired rule. A controller pod reads the object and builds the proxy config. With no controller, `get ingress` shows the object and ADDRESS stays empty. No request reaches the Service. `ingressClassName` says which controller takes the rule when several exist. The sample does not assume one company's controller.
:::

:::qa
Should the backend port be the Service port or the container port?
---
`port.number` is the Service `port`. In the sample that is `80`. The container listens on `8080`, and that number is `targetPort` on the Service. Write `8080` in the Ingress and the proxy hits the wrong port. Read the Service port with `kubectl get svc`, then write that same number in the Ingress.
:::

:::qa
What is the difference between Prefix and Exact?
---
Prefix matches paths that start with the path you wrote. `/api` can also match `/api/orders`. Exact takes only that path. The sample uses Prefix, because ImplementationSpecific depends on the controller. When both rules exist, it is safe to think of Exact first, but the controller decides the final order.
:::
