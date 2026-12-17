---
title: "RDS"
slug: rds
section: aws
description: "RDS is a managed database. The password is not in the JSON, and PubliclyAccessible is false."
tags: ["rds", "aws", "postgres"]
code: none
template: concept
---

## Why it matters

Open the database to the internet and anyone can try the port, and a password in the JSON is kept by git. Where you'll see this in a real job, you write the SQL, AWS patches the host, and the master password stays out of the file. An interviewer asks about the engine, the public flag, and Secrets Manager. This chapter teaches that managed database. This page does not call AWS.

## Definition

RDS is a managed relational database. You choose an engine, such as postgres, and AWS patches that host. You write the schema and the SQL. This is not an EC2 machine where you update the operating system yourself.

In a small example the identifier is `demo-orders-db`, which is a placeholder. `MasterUsername` `demo_admin` is a username, not a password. `ManageMasterUserPassword` true means the password is not written in this JSON. `PubliclyAccessible` is false. Storage `20` is a lesson choice. The account id and the endpoint are not here.

## How it works

### You write SQL, AWS handles the host

The engine in this sample is `postgres`. MySQL can be chosen too, but one engine is enough for one lesson. Pin a version later. For now, SQL is your work, and an operating system patch is not your daily SSH job. The endpoint hostname appears when the instance is created. The sample does not include a fake host name. When you create your own instance, the console shows that host. Do not write it back onto this page. Check field names in the [RDS guide](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html).

`DBInstanceClass` `db.t3.micro` is a small class, for a test. `AllocatedStorage` `20` means 20 gibibytes as a lesson choice, not the measured size of a database. A production size comes from your own data. A small class must be stopped or deleted after practice, because RDS costs money while it runs. This page does not create an instance. The example output shows the shape, not a live endpoint.

### The password is not in the file

There is no `MasterUserPassword` field in this sample. `ManageMasterUserPassword` true names the feature that keeps the password in Secrets Manager. Write the password in the JSON and it goes into git. Do not do that. `demo_admin` is a placeholder username. Keep your own username different, but still do not write the password in the file. Do not print the password in logs. Do not commit a connection string to a public repo.

If the account does not show that feature, enter the password in the console, not in the repo. Match the field name to the docs. I chose this flag because it keeps the password out of the file. The example output says `password field absent`. That is not the response of a live create.

### The public flag stays false

`PubliclyAccessible` false means do not open the database directly on the internet. Connect the app from inside the network. A security group id is not here, because it is created inside an account and The sample does not include one. Port `5432` is the common postgres port, but the sample JSON has no port field. After you learn, you can write the default explicitly. For now the public flag and the password matter more.

Do not set the flag to true just so a laptop can connect directly. That feels easy and it opens the database to the internet. A bastion or an app inside the network stays safer. VPC detail comes in later chapters. Here it is enough that public stays false.

### Backup and delete

RDS can keep an automated backup. The sample does not write a backup retention, so you read the default from the docs instead of memorizing a made-up number. Having a backup and trying a restore yourself are different. I do not know a company's restore time, and The sample does not include one. This page has no database at all.

Do not treat `demo-orders-db` as a production name. On delete the data goes away if you do not take a final snapshot. Give a practice instance a clearly demo name so nobody deletes a real one thinking it is practice, or the reverse.

| | RDS | Database on your own EC2 |
| --- | --- | --- |
| What it is | A managed engine, you write SQL | You handle both the host and the engine |
| Syntax | `Engine` postgres, class, storage | An instance plus your own install |
| When to use | When AWS patches and you write the schema | When you need full control of the host |
| Speed or memory | You choose class and storage | Instance size plus your own tuning |
| Common pitfall | Writing the password in the JSON | A public port and a missed patch |

Choose RDS when you want to write SQL and do not want a host patch as daily work, because the password still stays out of the file.

### What is in the JSON and what is not

The fields are identifier, engine, class, storage, username, the public flag, and `ManageMasterUserPassword`. There is no password field. There is no account id. There is no endpoint. Those three absences are on purpose. Change the identifier first. Change the class when a test needs a smaller or larger one. Do not set the public flag to true. The numbers are lesson choices, not live metrics.

## Example

The create request below has no password field. The identifier is a placeholder. The account id is absent.

```json create-db.json
{
  "DBInstanceIdentifier": "demo-orders-db",
  "Engine": "postgres",
  "DBInstanceClass": "db.t3.micro",
  "AllocatedStorage": 20,
  "MasterUsername": "demo_admin",
  "PubliclyAccessible": false,
  "ManageMasterUserPassword": true
}
```

Guess whether a password appears in the output. The text below is example output, not a live server.

```output
shape accepted
identifier demo-orders-db
password field absent
no account id
```

The output shows the shape. The identifier is a placeholder. The password field is absent. There is no account id. This site did not create a database.

Try it yourself. Why does `PubliclyAccessible` stay false?

:::answer
False does not open the database directly on the internet. The app connects from inside the network. Do not set true just because a laptop connection feels easy. A security group id is not invented here. The password is still not written in the JSON.
:::

## Common mistakes

- Writing `MasterUserPassword` in the JSON. It lands in git history.
- Setting `PubliclyAccessible` to true so a laptop can connect directly.
- Treating `demo-orders-db` as a production database. It is a placeholder name.
- Inventing an endpoint or an account id. Both appear after create, not here.
- Forgetting a snapshot when you delete a practice instance. The data goes away.

## Summary

- **Managed.** You write SQL. AWS patches the host. This is not daily SSH like EC2.
- **Engine.** The sample is postgres. Class `db.t3.micro` and storage `20` are lesson choices.
- **Password.** The field is absent. `ManageMasterUserPassword` true keeps it in Secrets Manager.
- **Private.** `PubliclyAccessible` is false. A security group id is not invented.
- **Name.** `demo-orders-db` is a placeholder. The endpoint is not in this file.

In the next chapter, IAM, you will read a principal, an action, and least privilege.

## Practice

1. Why is the password absent from the JSON?

:::answer
`ManageMasterUserPassword` true keeps the password in Secrets Manager. Write it in the JSON and git history keeps it. `demo_admin` is only a username. If the account does not show the feature, enter the password in the console, not in the repo. Do not print the password in logs.
:::

2. Why is `AllocatedStorage` 20 not a measured size?

:::answer
It is a lesson choice, not the measured size of a database. A production size should come from your own data. The class `db.t3.micro` is also a small class for a test. A running RDS costs money, so stop or delete it after practice. This page does not create an instance.
:::

## Interview Q&A

:::qa
Why is RDS different from a database on your own EC2?
---
On RDS I choose an engine, such as postgres, and I write SQL. AWS patches the host. On EC2 I handle both the operating system and the engine. In the sample, PubliclyAccessible is false and the password is not in the JSON. ManageMasterUserPassword true keeps the secret in Secrets Manager. The account id and the endpoint are not in this file.
:::

:::qa
Why is demo_admin not a password?
---
It is MasterUsername, a placeholder username. The password field is not in the sample at all. ManageMasterUserPassword true tells AWS to keep the password in Secrets Manager. Writing a password in the JSON is a git leak. Do not commit a connection string to a public repo either. Do not print the password in logs.
:::

:::qa
What does PubliclyAccessible false mean?
---
The database is not opened directly on the internet. The app should connect from inside the network. Do not set true just for an easy laptop connection. A security group id is not in this JSON, because it is created inside an account and The sample does not include one. There is no port field either. Learn the public flag and the password first.
:::

:::qa
What should you watch when deleting demo-orders-db?
---
It is a placeholder name, not a production database. On delete the data goes away if you do not take a final snapshot. Give a practice instance a clearly demo name, so real and practice do not get mixed. Backup retention is not written in the sample, so read the number from the docs. This page does not create a database, so the example output shows no endpoint.
:::
