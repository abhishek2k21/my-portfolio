---
title: RDS
slug: rds
section: aws
code: none
description: "RDS is a managed database. The password is not in the JSON, and PubliclyAccessible is false."
tags: [rds, aws, postgres, database]
---

## Introduction

RDS is a managed relational database. You choose an engine, such as postgres, and AWS patches that host. You write the schema and the SQL. This is not an EC2 machine where you patch the operating system yourself. Docs: [RDS welcome](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html). Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

The sample identifier demo-orders-db is a placeholder. MasterUsername demo_admin is a username, not a password. ManageMasterUserPassword true means the password is not written in this JSON. It goes to Secrets Manager. There is no account id here. 20 GB is a lesson choice, not a measured size. Read the JSON from top to bottom and name the one field a beginner should change first.

## 1. Managed engine

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Managed engine
subtitle: Like Paytm showing one database host
nodes: Engine | Schema | Host
captions: engine | schema | host
pill: ok | focus
step: 1. Engine | You choose the engine. | focus: 0
step: 2. Schema | You write the schema. | focus: 1
step: 3. Host | AWS manages the host. | focus: 2
:::

### 1.1 You and AWS

:::steps
title: You and AWS
subtitle: Like Paytm and You and AWS
nodes: Engine | Schema | Host
captions: engine | schema | host
pill: ok | focus
step: 1. Engine | You choose the engine. | focus: 0
step: 2. Schema | You write the schema. | focus: 1
step: 3. Host | AWS manages the host. | focus: 2
:::

The engine in the sample is postgres. You could choose mysql too, but one engine is enough for one lesson. Pin a version later. For now, SQL is your work, and an OS patch is not your daily SSH job. The output below is an example. This site did not call a cloud API.

An endpoint hostname appears when the instance is created. I will not invent one, such as a fake xyz.rds.amazonaws.com. When you create your own instance, the console shows that host. Do not write it back onto this page. The docs link is there so you can check the field names yourself instead of inventing them.

### 1.2 Size is a choice

:::steps
title: Size is a choice
subtitle: Like Paytm and Size is a choice
nodes: Class | Disk | Choice
captions: class | disk | choice
pill: ok | focus
step: 1. Class | Class is the machine size. | focus: 0
step: 2. Disk | The disk of 20 is a lesson choice. | focus: 1
step: 3. Choice | A choice is not a measured load. | focus: 2
:::

DBInstanceClass db.t3.micro is a small class, for a test. AllocatedStorage 20 means 20 gibibytes as a lesson, not the size of a company's real database. A production size will come from your own data. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

Stopping or deleting a small class after practice matters, because RDS bills while it runs. This page does not create an instance. The example output shows the shape, not a live endpoint. Move on when you can tell a placeholder from a real value without looking back at the file. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 2. Password and network

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Password and network
subtitle: Like Paytm showing a password kept out of the file
nodes: User | Secret | File
captions: user | secret | file
pill: ok | focus
step: 1. User | The user is demo_admin. | focus: 0
step: 2. Secret | The secret goes to the manager. | focus: 1
step: 3. File | The file has no password. | focus: 2
:::

### 2.1 No password in JSON

:::steps
title: No password in JSON
subtitle: Like Paytm and No password in JSON
nodes: User | Secret | File
captions: user | secret | file
pill: ok | focus
step: 1. User | The user is demo_admin. | focus: 0
step: 2. Secret | The secret goes to the manager. | focus: 1
step: 3. File | The file has no password. | focus: 2
:::

The MasterUserPassword field is absent from this sample. ManageMasterUserPassword true names the feature that keeps the password in Secrets Manager. If you write the password in JSON, it enters git. Do not do that. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

demo_admin is a placeholder username. Keep your own username different, but still do not write the password in the file. Do not print the password in logs. Do not commit a connection string in a public repo either. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

### 2.2 Not public

:::steps
title: Not public
subtitle: Like Paytm and Not public
nodes: Private | SG | App
captions: private | sg | app
pill: ok | focus
step: 1. Private | Private comes from the false flag. | focus: 0
step: 2. SG | A security group comes later. | focus: 1
step: 3. App | The app connects from inside the VPC. | focus: 2
:::

PubliclyAccessible false means you do not open the database directly on the internet. Connect the app from inside the VPC. There is no security group id here, because it is created inside an account and I will not invent one. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

Port 5432 is the common postgres port, but the sample JSON has no port field. You can write it explicitly after you are comfortable with the default. For now the public flag and the password idea matter more. Read the JSON from top to bottom and name the one field a beginner should change first.

## 3. Backups and deletes

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Backups and deletes
subtitle: Like Paytm showing one backup idea
nodes: Backup | Restore | Test
captions: backup | restore | test
pill: ok | focus
step: 1. Backup | Backup is an RDS feature. | focus: 0
step: 2. Restore | Restore is a separate action. | focus: 1
step: 3. Test | Test a restore sometime. | focus: 2
:::

### 3.1 Backup window

:::steps
title: Backup window
subtitle: Like Paytm and Backup window
nodes: Backup | Restore | Test
captions: backup | restore | test
pill: ok | focus
step: 1. Backup | Backup is an RDS feature. | focus: 0
step: 2. Restore | Restore is a separate action. | focus: 1
step: 3. Test | Test a restore sometime. | focus: 2
:::

RDS can keep automated backups. The sample does not write a backup retention, so you read the default from the docs instead of memorizing a number from me. A restore matters when someone deletes a table by mistake. Having a backup and testing a restore are different. The output below is an example. This site did not call a cloud API.

I do not know a company's restore time, and I will not invent one here. Run your own drill when you have an account. There is no database on this page. The docs link is there so you can check the field names yourself instead of inventing them. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

### 3.2 Delete protection

:::steps
title: Delete protection
subtitle: Like Paytm and Delete protection
nodes: Name | Delete | Care
captions: name | delete | care
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Delete | Delete does not bring it back. | focus: 1
step: 3. Care | Practice with care. | focus: 2
:::

Do not treat demo-orders-db as a production name. A delete removes data if you skip a final snapshot. Give a practice instance a clearly demo name so nobody deletes it thinking it is real, or deletes a real one thinking it is practice. Least privilege means the policy allows only the action you named on purpose.

The company box uses the Paytm homepage. It does not state their database size, password, or region. It only says Paytm's public site takes payments, while this lesson is about a managed database. Move on when you can tell a placeholder from a real value without looking back at the file. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Read the JSON
subtitle: Like Paytm showing a create shape
nodes: Id | Engine | Flag
captions: id | engine | flag
pill: ok | focus
step: 1. Id | The id is a placeholder name. | focus: 0
step: 2. Engine | The engine is postgres. | focus: 1
step: 3. Flag | The flag is public false. | focus: 2
:::

### 4.1 Fields

:::steps
title: Fields
subtitle: Like Paytm and Fields
nodes: Id | Engine | Flag
captions: id | engine | flag
pill: ok | focus
step: 1. Id | The id is a placeholder name. | focus: 0
step: 2. Engine | The engine is postgres. | focus: 1
step: 3. Flag | The flag is public false. | focus: 2
:::

The JSON has the identifier, engine, class, storage, username, public flag, and ManageMasterUserPassword. There is no password field. There is no account id. There is no endpoint. Those three missing pieces are on purpose. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

The example output says the shape was accepted and that the password is absent. That is not a live create response. When you run it, an endpoint will appear. Store it with the secret, not in git. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

### 4.2 What you change

:::steps
title: What you change
subtitle: Like Paytm and What you change
nodes: Name | Class | Keep
captions: name | class | keep
pill: ok | focus
step: 1. Name | Keep your own name. | focus: 0
step: 2. Class | The class can change later. | focus: 1
step: 3. Keep | Keep the password outside. | focus: 2
:::

Change the identifier first, then the class if the test needs smaller or larger. Do not set the public flag to true just because a laptop connection feels easy. A bastion, or an app inside the VPC, is the better default. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

Match the field names against the docs. I chose ManageMasterUserPassword because it keeps the password out of the file. If your account does not show that feature, enter the password in the console, not in the repo. Read the JSON from top to bottom and name the one field a beginner should change first.

## 5. Commands and config

:::company
name: Paytm
url: https://paytm.com/
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Config
subtitle: Like Paytm reading a config file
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
subtitle: Like Paytm keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This RDS create shape is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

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

Example output, not run in CI:

```output
shape accepted
identifier demo-orders-db
password field absent
no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Paytm running one command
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
line: RDS is a managed database. I write SQL. AWS patches the host. | Use this as the definition.
line: The password is not in the JSON. | Use this before someone adds a field.
line: PubliclyAccessible stays false. | Use this about the network.
line: demo-orders-db is a placeholder name. | Use this about the identifier.
line: Twenty gibibytes here is a lesson choice. | Use this about the storage number.
line: This page did not create a database. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Managed engine.** The engine in the sample is postgres. You could choose mysql too, but one engine is enough for one lesson. Pin a version later. For now, SQL is your work, and an OS patch is not your daily SSH job. The output below is an example. This site did not call a cloud API.
- **2. Password and network.** The MasterUserPassword field is absent from this sample. ManageMasterUserPassword true names the feature that keeps the password in Secrets Manager. If you write the password in JSON, it enters git. Do not do that. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.
- **3. Backups and deletes.** RDS can keep automated backups. The sample does not write a backup retention, so you read the default from the docs instead of memorizing a number from me. A restore matters when someone deletes a table by mistake. Having a backup and testing a restore are different. The output below is an example. This site did not call a cloud API.
- **4. Read the JSON.** The JSON has the identifier, engine, class, storage, username, public flag, and ManageMasterUserPassword. There is no password field. There is no account id. There is no endpoint. Those three missing pieces are on purpose. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## Practice Questions

1. What is the difference between RDS and a database on EC2?

:::answer
**Answer:** RDS patches the host. You write the SQL.

1. You choose the engine.
2. OS SSH is not the daily job.
3. Do not invent an endpoint.

**Edges:** This is not an EC2 instance.
:::

2. Why is the password not in the JSON?

:::answer
**Answer:** ManageMasterUserPassword keeps it in Secrets Manager.

1. The MasterUserPassword field is absent.
2. The username is not the password.
3. Do not put a connection string in git.

**Edges:** Do not print the password in logs.
:::

3. Why is PubliclyAccessible false?

:::answer
**Answer:** The database should not open directly on the internet.

1. Let the app connect from inside the VPC.
2. Do not invent a security group id.
3. Do not set true for laptop ease.

**Edges:** The port is not written in the sample.
:::

4. What is 20 GB here?

:::answer
**Answer:** A lesson choice, not a measured database size.

1. The class is a test size too.
2. Production will come from your own data.
3. The bill grows while it runs.

**Edges:** This page did not create an instance.
:::

5. Why are backup and restore different?

:::answer
**Answer:** Having a backup is not the same as testing a restore.

1. Retention is not in the sample.
2. Do not invent a company time.
3. Run the drill in your own account.

**Edges:** There is no database here.
:::

6. Why do you not call demo-orders-db production?

:::answer
**Answer:** It is a placeholder name.

1. Delete can remove data.
2. Keep the demo name obvious.
3. It is not a Paytm size.

**Edges:** Think before a delete without a final snapshot.
:::

## Assignment

On paper, write an RDS JSON shape: identifier my-demo-db, engine postgres, class db.t3.micro, storage 20, username demo_admin, PubliclyAccessible false, ManageMasterUserPassword true. Do not write a password field. Under it, three lines: why you do not invent an endpoint, why the public flag stays false, and why 20 GB is a lesson choice. Do not write an account id.

## Q&A

:::qa
How would you define RDS in an interview?
---
A managed relational database. I choose the engine, I write the SQL, and AWS patches the host. It is not a database I installed myself on EC2.

The password does not sit in the file. The sample uses ManageMasterUserPassword. PubliclyAccessible stays false. You do not invent an account id or an endpoint.
:::

:::qa
What does ManageMasterUserPassword do?
---
It tells RDS to keep the master password in Secrets Manager. That is why the JSON has no MasterUserPassword field. The username demo_admin is not the password.

If the feature is not shown, enter the password in the console, not in the repo. Do not print it in logs. Do not commit a connection string to public git.
:::

:::qa
Why is the endpoint absent from the sample?
---
It appears when the instance is created. Writing a fake hostname would be a lie. The console will show your host. Do not paste it onto this page.

The security group id is missing too, because it is created inside an account. I do not invent it.
:::

:::qa
When would you even think about PubliclyAccessible true?
---
Almost never, for a beginner. A direct laptop connection feels easy and leaves the database open on the internet. An app inside the VPC, or a bastion, is the better default.

The sample keeps false. The port is not in the JSON either. First understand the network as closed, then read the docs if you truly need a change.
:::

:::qa
Why do you not treat 20 and db.t3.micro as metrics?
---
They are lesson choices, not measured storage from an account. A production size should come from your own data. The company box does not claim their size.

A running instance creates a bill. This page does not create one. After practice, stop or delete the small instance.
:::

:::qa
Why is backup retention not written here?
---
So you do not memorize a number from me. The default is in the docs. Having a backup and a restore drill are different. Do not invent a company's restore time.

A delete can remove data if you skip a snapshot. Keep the demo name obvious so real and practice do not mix.
:::

