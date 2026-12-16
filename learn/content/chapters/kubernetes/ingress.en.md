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

Inside the cluster, a Service name is enough. From outside, a client needs a host and a path, such as `shop.example.com/api`. An Ingress is the HTTP rule that gives that request the right Service name. Without it you open a separate public port for every app. An interviewer asks about the host, the path, and the controller. Where you'll see this in a real job is one host with many paths going to different Services, while the Service still chooses the pods.

## Definition

An Ingress is the object that sends HTTP and HTTPS, by host and path, to a Service. That is the English term. It does not replace the Service. The Service still chooses pods by label. The Ingress only says: a request for this host and this path goes to this Service port. Without an ingress controller the object sits in the cluster and no traffic arrives.

A tiny example: host `shop.example.com`, path `/api`, Prefix, backend Service `demo-web` port `80`. `example.com` is a documentation domain. It is not a company site.

## How it works

### Host, path, and pathType

A rule has a `host` and `http.paths`. The sample keeps one host and one path. Prefix on `/api` matches paths that start with `/api`, such as `/api/orders`. Exact matches only that path, not `/api/orders`. ImplementationSpecific leaves the match to the controller, so the sample uses Prefix. When both Exact and Prefix exist, it is safe to think of Exact first, but the real order depends on the controller.

Leave the host empty and many controllers accept any Host header. Write the host in a demo so you know which site it is. One Ingress can hold many rules. `/api` can go to an API Service and `/` to another. The sample keeps one rule so the mapping stays clear.

`backend.service.name` is the Service name, not a pod name. `backend.service.port.number` is the Service `port`, not the container `targetPort`. If the Service listens on `80` and the container listens on `8080`, write `80` in the Ingress. Write `8080` and the proxy goes to the wrong port. The mapping from the Service chapter is what you use here.

### No controller means no traffic

Ingress YAML is the desired rule. A controller is the program that reads the object and builds its proxy config. The controller itself runs as a pod, such as an nginx controller or a cloud controller. The sample does not assume one product. Without a controller, `kubectl get ingress` can show the object while ADDRESS stays empty. The rule is in the file. No proxy is applying it.

When several controllers exist, `ingressClassName` says which one takes this object. With no class, a default controller may take it, and the default depends on the cluster. Check the class before a demo. The wrong class can ignore the rule quietly. The address outside the cluster belongs to the controller's Service or LoadBalancer. The Ingress object does not create a public IP by itself.

A TLS certificate lives in a Secret. Secrets are the next chapter. This file has no TLS block, so the certificate shape is not taught here. The HTTP sample is enough. Do not treat a real certificate as this chapter's demo.

### The Service is still in the middle

The client opens `shop.example.com/api`. The controller sends the request to Service `demo-web` on port `80`. The Service chooses ready pods and reaches `targetPort`. The Ingress does not select pods by label. The selector stays on the Service. Empty endpoints can still produce a `502` even when the Ingress looks right. Check the Service and the endpoints first, then the Ingress rule.

A wrong path can make the controller return `404`, and the request never reaches the app. A wrong host does not match the rule. `describe ingress` shows the backend name and port. Events can also say whether the controller accepted the rule. kubectl is not running in this sample. The output is an example.

Two apps on one host are fine when the paths differ. Do not give the same path to two backends, or the controller picks one and the other stays quiet. A new path is a new rule. A new host is a new rule. Do not write a pod IP in the Ingress.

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

Guess why ADDRESS can stay empty before you read the output. The text below is example output, not a live cluster.

```output
NAME       CLASS    HOSTS               ADDRESS   PORTS   AGE
demo-web   <none>   shop.example.com    <none>    80      10s
```

CLASS `<none>` means this file sets no class. ADDRESS `<none>` means no controller has given an address. The object exists. Traffic arrives when a controller reads the rule.

The backend port is the Service port `80`, not the container port `8080`. The text below is example output. kubectl is not running here.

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
