---
title: Ingress
slug: ingress
section: kubernetes
code: none
description: "An Ingress sends an HTTP host and path to a Service. Without a controller the object does nothing."
tags: [kubernetes, ingress, http]
---

## Introduction

An Ingress is an object that sends HTTP and HTTPS to a Service by host and path. shop.example.com/api can go to the menu-api Service on port 80. This is not a replacement for a Service. The Service still chooses the pods. The Ingress only gives a request from outside the name of the right Service. Without an ingress controller this YAML sits in the cluster and no traffic arrives. The controller is the pod that reads the object and builds its proxy config, such as nginx or a cloud controller. The sample does not assume a controller name. example.com is a documentation domain.

pathType Prefix matches paths that start with /api. Exact matches only that path. ImplementationSpecific leaves it to the controller, so the sample keeps Prefix. The backend service.name is menu-api and port.number is 80, the Service port, not the container's 8080. The wrong number sends the proxy to the wrong port. TLS needs a separate Secret. The sample has no TLS, so the file stays short. Do not treat a certificate as a real company cert. This course does not start a cluster.

## 1. Host and path

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Host and path
subtitle: Like Flipkart showing Host and path
nodes: Host | Path | Back
captions: name | url | svc
pill: ok | focus
step: 1. Host | host is which site. | focus: 0
step: 2. Path | path is part of the URL. | focus: 1
step: 3. Back | backend is the Service name. | focus: 2
:::

### 1.1 A rule

:::steps
title: A rule
subtitle: Like Flipkart and A rule
nodes: Host | Path | Back
captions: name | url | svc
pill: ok | focus
step: 1. Host | host is which site. | focus: 0
step: 2. Path | path is part of the URL. | focus: 1
step: 3. Back | backend is the Service name. | focus: 2
:::

One Ingress can hold many rules. The sample keeps one host and one path. The /api Prefix goes to the menu API. / can go to a shop web Service, in a separate rule. Order and specificity depend on the controller. Thinking of Exact before Prefix is safe when both exist. The sample has only /api so one rule is clear. If you leave the host empty, many controllers take any host. In a demo, write the host so you know which site it is.

Pointing shop.example.com at the controller address with DNS is a separate job. The Ingress object does not create a DNS record. You need an A record for the domain, or one line in local /etc/hosts, aimed at the controller IP. Without that the browser does not resolve the name. This step is outside Kubernetes. The sample does not give an IP. A company's real DNS zone is not here. example.com is a reserved documentation domain.

### 1.2 The controller is required

:::steps
title: The controller is required
subtitle: Like Flipkart and The controller is required
nodes: Obj | Ctl | Class
captions: wish | run | which
pill: ok | focus
step: 1. Obj | The Ingress object is only a wish. | focus: 0
step: 2. Ctl | The controller reads it and builds a proxy. | focus: 1
step: 3. Class | ingressClassName is which controller. | focus: 2
:::

kubectl get ingress can show an empty ADDRESS when there is no controller. That is like a Pending LoadBalancer: the object exists, the implementation does not. The controller is installed first, then the Ingress. A class name, such as nginx, says which controller will take this object. The wrong class gets ignored. The sample omits the class so the YAML stays short. Write the class that exists on your cluster. If two controllers exist, the one without a class can take the wrong object.

The controller itself is usually a Deployment and a Service, often LoadBalancer or NodePort. That is what listens on port 80 from outside. Your app pods do not listen on port 80. The request hits the controller, the rule matches, then the menu-api Service. Three hops: client, controller, Service, pod. In debug, check each hop apart. Controller logs, then Service endpoints, then pod logs. Do not blame one hop for another.

## 2. Path types

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: Path types
subtitle: Like Flipkart showing Path types
nodes: Pre | Ex | Impl
captions: start | same | skip
pill: ok | focus
step: 1. Pre | Prefix matches from the start. | focus: 0
step: 2. Ex | Exact demands the whole path. | focus: 1
step: 3. Impl | Avoid ImplementationSpecific until you know. | focus: 2
:::

### 2.1 Prefix and Exact

:::steps
title: Prefix and Exact
subtitle: Like Flipkart and Prefix and Exact
nodes: Pre | Ex | Impl
captions: start | same | skip
pill: ok | focus
step: 1. Pre | Prefix matches from the start. | focus: 0
step: 2. Ex | Exact demands the whole path. | focus: 1
step: 3. Impl | Avoid ImplementationSpecific until you know. | focus: 2
:::

Prefix /api matches /api/menu and, in some versions, can also match /apiary, because it is a string prefix. Newer rules treat /api as a path segment so /apiary is not taken. Behavior depends on the version. So think about the path as /api/ with a trailing slash and test it. Exact /api is only /api, not /api/menu. Prefix is more useful for an API. The sample is Prefix. Run one example from your controller's docs. Do not assume from memory.

A rewrite annotation is controller specific. A key such as nginx.ingress.kubernetes.io is not on every cluster. The sample keeps no annotation, so the YAML stays simple and straight for the parser. The app should work with the /api prefix, or you add the controller's rewrite on purpose. Copying an annotation without thinking gets ignored on another controller. In an interview, say: path match is in the object, and rewrite is an extra from the controller.

### 2.2 The backend port

:::steps
title: The backend port
subtitle: Like Flipkart and The backend port
nodes: Num | Not | Name
captions: 80 | 8080 | http
pill: ok | focus
step: 1. Num | number is the Service port. | focus: 0
step: 2. Not | 8080, the container port, can be wrong here. | focus: 1
step: 3. Name | You can also join by name. | focus: 2
:::

service.port.number 80 matches the port in the Service yaml. You do not write targetPort 8080 here. The Ingress talks to the Service, not straight to the pod. If you write 8080 and the Service has no port 8080, the controller errors or traffic fails. Look at the PORT column of get svc. That is the number that goes in the Ingress. The name http is useful when the number changes later. The sample uses the number because it is visible in the file.

If a path goes to the wrong Service, the app returns a 404 that belongs to the app, not to the Ingress. If the body is the app's error page, the request arrived. If it is the controller's default 404 page, the rule did not match. The two 404s are different. Read the response body. A default backend is a fallback Service on some controllers. It is not in the sample. Test the specific rule first.

## 3. TLS briefly

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: TLS briefly
subtitle: Like Flipkart showing TLS briefly
nodes: Http | Tls | Fake
captions: now | cert | no
pill: ok | focus
step: 1. Http | The sample is HTTP. | focus: 0
step: 2. Tls | A TLS certificate lives in a Secret. | focus: 1
step: 3. Fake | A real cert is not here. | focus: 2
:::

### 3.1 The Secret comes later

:::steps
title: The Secret comes later
subtitle: Like Flipkart and The Secret comes later
nodes: Http | Tls | Fake
captions: now | cert | no
pill: ok | focus
step: 1. Http | The sample is HTTP. | focus: 0
step: 2. Tls | A TLS certificate lives in a Secret. | focus: 1
step: 3. Fake | A real cert is not here. | focus: 2
:::

spec.tls takes hosts and a secretName. The Secret type is kubernetes.io/tls, with tls.crt and tls.key. Do not put the key in git. A tool such as cert-manager can create the cert later. The sample leaves this complexity out. In an interview, say this much: an Ingress can terminate TLS at the controller, and then HTTP can continue to the Service inside. End-to-end TLS is a different design. Do not call them the same.

A bad cert gives a browser warning. Do not make a habit of ignoring it with -k, as in the Docker chapter. Learn with HTTP in the demo, then TLS. With a local hosts file you can point shop.example.com at 127.0.0.1 when the controller is there. That is not DNS. It is only your machine. It will not work on another laptop. Explain that to the team.

### 3.2 Debug order

:::steps
title: Debug order
subtitle: Like Flipkart and Debug order
nodes: Dns | Ctl | Svc
captions: name | addr | ep
pill: ok | focus
step: 1. Dns | First the name must resolve. | focus: 0
step: 2. Ctl | Then the controller address. | focus: 1
step: 3. Svc | Then the Service endpoints. | focus: 2
:::

If the browser fails, curl -v the host first. A resolve failure is DNS. Connection refused means the controller is not listening. Read a 404 body. 502 or 503 often means empty endpoints. Then reopen the Service chapter. Applying the Ingress again and again does not make pods ready. get ingress, then get svc, then get pods. Three commands. Events in describe ingress hold the controller's complaint, such as service not found.

If the annotation and the class are wrong, the object can look healthy and traffic never arrives. Events in describe can be empty because no controller is even looking. List classes with kubectl get ingressclass. An empty list means the controller is not installed. That is the first fix, not the third word of the YAML. The sample YAML works when a class and a controller exist.

## 4. What to remember

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
:::

:::steps
title: What to remember
subtitle: Like Flipkart showing What to remember
nodes: Ing | Svc | Pod
captions: http | pods | app
pill: ok | focus
step: 1. Ing | An Ingress is HTTP rules. | focus: 0
step: 2. Svc | The Service chooses pods. | focus: 1
step: 3. Pod | The pod runs the app. | focus: 2
:::

### 4.1 Three objects

:::steps
title: Three objects
subtitle: Like Flipkart and Three objects
nodes: Ing | Svc | Pod
captions: http | pods | app
pill: ok | focus
step: 1. Ing | An Ingress is HTTP rules. | focus: 0
step: 2. Svc | The Service chooses pods. | focus: 1
step: 3. Pod | The pod runs the app. | focus: 2
:::

One minute in an interview: the client sends host and path, the controller reads the rule, the Service sends to ready pods, and the pod answers. Four actors. An Ingress alone listens to nothing. A Service is L4. An Ingress is L7. You want both when HTTP comes from outside. If you are only inside the cluster, you do not need an Ingress. A Service is enough. The sample shows an outside host, so there is an Ingress.

Keep the file in git. Keep the host on example.com until you have your own domain. Do not copy a company domain. The path /api is a demo. The backend name must match the Service. The port must be the Service port. The class must be your cluster's. That is the review checklist. Before apply, ask whether a controller exists.

### 4.2 Limits

:::steps
title: Limits
subtitle: Like Flipkart and Limits
nodes: Tcp | One | Gw
captions: no | http | later
pill: ok | focus
step: 1. Tcp | An Ingress is not generic TCP. | focus: 0
step: 2. One | It is for the HTTP family. | focus: 1
step: 3. Gw | The Gateway API is a newer alternative. | focus: 2
:::

Do not send database TCP through an Ingress. That is the job of a Service or a LoadBalancer. An Ingress understands HTTP. The Gateway API is a newer standard that can route beyond HTTP too. Many clusters still use Ingress. In an interview, say Ingress clearly and know the Gateway API by name. The detail can wait. The sample is Ingress because that is still the everyday object.

Controller configuration, such as a body size limit, comes from annotations and differs for every product. Do not push that into this chapter. Match the rule first. Then the limits. Otherwise you cannot debug a basic host because of an annotation. A short file, one path, one service. Start there.

## 5. Commands and config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Ek team jaise Flipkart Ingress se host aur path ko Service tak le ja sakti hai. Yeh Flipkart ka private domain rule nahi hai, sirf Ingress ka idea hai.
en: A team like Flipkart can send a host and a path to a Service with an Ingress. This is not a private domain rule from Flipkart. It is the Ingress idea.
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

The host shop.example.com is for documentation. Port 80 is the Service port. Without a controller this object does not listen to traffic.

```yaml ingress.yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
spec:
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: menu-api
                port:
                  number: 80
```

Example output, not run in CI:

```output
ingress.networking.k8s.io/shop created
```

If ADDRESS is empty, there is no controller. The CLASS column can differ on your cluster. This is an example.

```bash get-ingress.sh
kubectl apply -f ingress.yaml
kubectl get ingress shop
```

Example output, not run in CI:

```output
ingress.networking.k8s.io/shop created
NAME   CLASS   HOSTS              ADDRESS   PORTS   AGE
shop   nginx   shop.example.com   10.0.0.8  80      12s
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
line: An Ingress is a wish. A controller is what actually listens. | Use this when ADDRESS is empty.
line: The backend port is the Service port, not the container port. | Use this when traffic hits the wrong number.
line: I do not copy a company domain into the sample. example.com is enough. | Use this before you pick a host.
line: A 502 often means the Service has no ready pods. | Use this before you rewrite the Ingress.
line: Prefix and Exact are different. I test the path. | Use this when /apiary also matches.
line: TLS lives in a Secret. I do not commit the key. | Use this when someone pastes a certificate into git.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Host and path.** One Ingress can hold many rules. The sample keeps one host and one path. The /api Prefix goes to the menu API. / can go to a shop web Service, in a separate rule. Order and specificity depend on the controller. Thinking of Exact before Prefix is safe when both exist. The sample has only /api so one rule is clear. If you leave the host empty, many controllers take any host. In a demo, write the host so you know which site it is.
- **2. Path types.** Prefix /api matches /api/menu and, in some versions, can also match /apiary, because it is a string prefix. Newer rules treat /api as a path segment so /apiary is not taken. Behavior depends on the version. So think about the path as /api/ with a trailing slash and test it. Exact /api is only /api, not /api/menu. Prefix is more useful for an API. The sample is Prefix. Run one example from your controller's docs. Do not assume from memory.
- **3. TLS briefly.** spec.tls takes hosts and a secretName. The Secret type is kubernetes.io/tls, with tls.crt and tls.key. Do not put the key in git. A tool such as cert-manager can create the cert later. The sample leaves this complexity out. In an interview, say this much: an Ingress can terminate TLS at the controller, and then HTTP can continue to the Service inside. End-to-end TLS is a different design. Do not call them the same.
- **4. What to remember.** One minute in an interview: the client sends host and path, the controller reads the rule, the Service sends to ready pods, and the pod answers. Four actors. An Ingress alone listens to nothing. A Service is L4. An Ingress is L7. You want both when HTTP comes from outside. If you are only inside the cluster, you do not need an Ingress. A Service is enough. The sample shows an outside host, so there is an Ingress.

## Practice Questions

1. How is an Ingress different from a Service?

:::answer
**Answer:** An Ingress chooses a Service by host and path. A Service chooses pods.

1. An Ingress is L7.
2. A Service is L4.
3. Without a controller, no traffic arrives.
4. The backend port is the Service port.

**Edges:** The path /api is not the container port 8080.
:::

2. Why does ADDRESS stay empty?

:::answer
**Answer:** There is no controller, or the class does not match.

1. Look with get ingressclass.
2. The object can still apply.
3. The Ingress does not create a DNS record itself.
4. example.com is a documentation domain.

**Edges:** Empty events mean no controller is even looking.
:::

3. What is the difference between Prefix and Exact?

:::answer
**Answer:** Prefix matches the start. Exact demands the whole path.

1. /api/menu can arrive through Prefix.
2. Exact /api will not take the menu subpath.
3. Behavior for /apiary changes by version.
4. Avoid ImplementationSpecific.

**Edges:** A rewrite annotation is not on every controller.
:::

4. When do you get a 502?

:::answer
**Answer:** Often when the Service endpoints are empty. The Ingress rule has already matched.

1. The app's 404 and the controller's 404 are different.
2. Read the body.
3. Run get endpoints.
4. Applying the Ingress does not make pods ready.

**Edges:** A service not found event is the wrong backend name.
:::

5. Why is TLS absent from the sample?

:::answer
**Answer:** A certificate Secret is a separate object and the key should not go into git.

1. It can terminate at the controller.
2. Inside, it can be HTTP.
3. End-to-end TLS is a different design.
4. Do not make -k a habit.

**Edges:** A local hosts file works only on your machine.
:::

6. Why do you not send a database through an Ingress?

:::answer
**Answer:** An Ingress understands HTTP. Database TCP is the job of a Service or a LoadBalancer.

1. The Gateway API is a newer name.
2. Many clusters still use Ingress.
3. Learn one HTTP rule first.
4. Annotation limits come later.

**Edges:** Check three hops: controller, Service, pod.
:::

## Assignment

Write ingress.yaml: host shop.example.com, path /api, pathType Prefix, backend service menu-api port number 80. Write a class only when your local cluster has an ingressclass. Before apply, run get ingressclass. If there is no cluster, write the three hops and the reason for an empty ADDRESS. Do not add a company domain or a certificate.

## Q&A

:::qa
Why does an Ingress stay empty without a controller?
---
The object is only a rule. A controller pod reads it, builds proxy config, and listens from outside. Without a controller the ADDRESS stays empty and no traffic arrives.

ingressClassName says which controller will take it. If get ingressclass is empty, install a controller first. The third word of the YAML is not the first fix.
:::

:::qa
Why is the backend port 80, not 8080?
---
The Ingress talks to the Service. The Service port is 80. The container's 8080 is the targetPort, hidden behind the Service. If you write 8080, the controller goes to the wrong port.

Look at the PORT column of get svc. You can also join by the name http. The path /api is not a port number.
:::

:::qa
What is the catch in a Prefix match?
---
Older controllers could also match /api to /apiary. Newer segment rules are better. Check the version and test. Exact is only the whole path.

A rewrite annotation is controller specific. The sample keeps no annotation. The app should work with /api, or you add a rewrite on purpose.
:::

:::qa
How do you separate a 404 and a 502?
---
The app's 404 body belongs to the app. The request arrived. The controller's default 404 shows the rule did not match. 502 or 503 is often empty endpoints.

get endpoints, then pod status. Applying the Ingress does not fix readiness. describe ingress can say service not found.
:::

:::qa
What is the relationship between DNS and an Ingress?
---
The Ingress object does not create a DNS record. You point the name at the controller IP with an A record or a local hosts file. example.com is a documentation domain.

A local hosts file works only on your machine. Do not copy a company zone. A TLS Secret is separate and the key does not go into git.
:::

:::qa
Why is an Ingress wrong for a TCP database?
---
It is for the HTTP family. A database needs a Service or a LoadBalancer. The Gateway API is a newer standard that can take more protocols, but the everyday object is still Ingress.

Learn one host and one path first. Annotation limits come later. Three hops: controller, Service, pod.
:::

