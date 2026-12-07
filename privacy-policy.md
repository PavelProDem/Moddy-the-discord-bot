---
layout: default
title: Privacy Policy
permalink: /privacy-policy/
---
# Privacy Policy

**Bot:** Moddy
**Operator:** @pavelprodem, Finland, Åland Islands
**Contact:** moddy.owner@protonmail.com
**Effective:** 07.12.2026 (DD.MM.YYYY)

This policy explains what the bot stores when you use it on Discord, why, how long, who can see it, and what you can do about it. It applies to people who use the bot's commands, are moderated by it, appeal a punishment, or are on a server where the bot's features are switched on.

The bot is run by its operator. Each server's staff decide how the bot is used in that server, and they decide what happens to moderation decisions made there. Where this policy says a server decides something, that server is responsible for it.

## 1. Who may use the bot

Discord requires users to be at least 13 years old. The bot is for people who meet that requirement and the minimum age of digital consent where they live. If we learn that we hold data about a younger person, we delete it.

## 2. What is stored

The bot stores only what a feature needs. Nothing is stored unless a server turns that feature on or someone uses a command.

**Discord identifiers and names.** Your Discord user ID, and the IDs of servers, channels, roles and messages that a feature refers to. Server names are stored with network and global-permit records. Usernames are not stored in the bot's database, but they are sent to Google Sheets if a server connects one (see section 4).

**Moderation records.** For each warning, timeout, kick, ban, unban and purge: the target's user ID, the action, the reason written by the moderator, the duration, the date, the moderator's user ID, and any proof. Proof is an image or file (up to 8 MB) or a link that staff attach. Proof files are stored in the bot's database with the case.

**Appeals.** The text you write, the case it concerns, the decision and the reviewer's note.

**Duty and event records (staff only).** Time on duty and any notes you enter, and events you were listed in as host, co-host, supervisor or attendee, with the event type and the proof link. The person who logged an event is recorded.

**Network records.** When a server's staff ban, kick, time out or unban someone through a network, the bot keeps the target's user ID, the action, the reason, the duration, any proof link, any proof file, the name of the server where it happened, and when it was sent.

**Accounts (staff only).** For the bot's password-protected commands: your user ID, a password hash, an encrypted two-factor secret if you enable it, hashed recovery codes, and the date and outcome of sign-in attempts. Passwords are never stored in readable form.

**Permits.** Which permit level you or your roles hold, and any allow or deny exceptions set for you.

**Privacy requests.** The request you made, any note you gave, and the decision.

**Deletion record.** When personal data is deleted for a person, the bot records the time, your user ID, the server ID and the kind of deletion. It holds no other details. See section 5.

**Support contacts.** Anything you send us by email or in support.

## 3. What is not stored

- Message text. The bot does not write message content to its database. Messages are read only to check auto-moderation rules, and text used for duplicate-message detection is held in memory for a short time (see section 5). If a server's staff turn on the message log, edits and deletions are copied into a channel of that server; that copy is in Discord and under that server's control.
- Direct messages, voice, and the content of calls.
- Passwords and recovery codes in readable form.
- IP addresses, in the bot's own records. Discord, the hosting provider and the operator's email provider can see IP addresses under their own policies.
- Advertising identifiers, tracking cookies, or analytics about you.

## 4. Who receives it

**Staff of the server where it was collected.** Each server chooses which features are on and which of its staff can see the results.

**Other servers, only for network records.** Servers in the same network can be told about a ban, kick, timeout or unban: your user ID, the action, the reason, the duration, the proof, and the name of the server. Warnings, message purges, automatic moderation actions, duty and event data, and the identity of the staff member are not shared. The universal network includes every server the bot is in. Each receiving server decides what to do: ignore it, show it, ask its staff, or apply it. Some servers apply bans automatically (see section 7).

**Google, only if a server connects a Google Sheet.** The sheet receives your Discord user ID, your username or display name, and the duty and event numbers the server chose to map. The sheet belongs to that server. The bot removes your row when you leave the server or ask for your data to be deleted. Copies already saved elsewhere, and Google's version history, are controlled by that server's staff.

**Service providers.** Discord (the platform the bot runs on), Vortigern Industries (where the bot and its database run; located in USA), Proton Mail (for email replies), and haveibeenpwned.com, which receives only the first five characters of a hash of a new password to check it against known breaches. Staff can switch this check off.

**Authorities**, if the law requires it.

**The operator.** The operator can see server-level information and the global log of actions taken with global permits. The operator does not sell data.

We do not sell your data, share it with advertising networks or data brokers, or use it to train AI models.

## 5. How long it is kept

| What | How long | Notes |
|---|---|---|
| Moderation records (warnings, timeouts, kicks, purges, unbans) | 1 year by default, then deleted | Each server can change this or keep records until removed. |
| Bans | 2 years by default, then deleted | Same as above. A temporary ban that is still running is kept until it expires. |
| Proof files | Same as the case they belong to | Deleted with the case. |
| Appeals | 1 month after the decision | Open appeals are kept until they are decided. |
| Network records | 90 days after the action | Proof files are removed once every server that needed them has been told. |
| Duty and event records | Until you leave the server or ask for them to be deleted | There is no automatic expiry. |
| Staff accounts | Until you delete them | Sign-in history is kept for 180 days. |
| Global permit actions (audit log) | 1 year | |
| Privacy requests | 1 year after they are handled | |
| Deletion record | 200 days | Kept in a separate file so deletions survive a restore from an old backup. |
| Message text used for duplicate detection | Held in memory for about an hour, then discarded | Lost on restart. |
| Recently seen messages in the bot's Discord library | Held in memory for a short time | Lost on restart. |
| Logs (console and recent errors) | Recent warnings and errors are kept in memory until restart. Console output is kept by the hosting provider for [PERIOD]. | Log lines may include user and server IDs. |

When the bot is removed from a server, [DRAFTING NOTE: the code does not currently delete that server's data when the bot leaves. Choose one: (a) say "data for that server is kept until the periods above end, or until a request is made", or (b) add an automatic deletion and say "data for that server is deleted within [X] days".]

When you leave a server, your duty and event records there are deleted, your permit assignments are removed, and your row is removed from connected sheets.

## 6. Your rights and how to use them

You can ask for any of the following:

- **See your data and get a copy.** Use `/privacy mydata` in a server, or `/privacy mydata everywhere` for all servers. You get a summary and a JSON file, visible only to you. [DRAFTING NOTE: the current export lists proof files as a yes/no flag and does not include their contents. Either add the contents, or say so here.]
- **Delete your data.** Use `/privacy request deletion`. Duty, event and sheet data are deleted straight away after you confirm. Moderation and network records are kept for safety, so a person reviews that part. Staff may keep a record of a temporary ban that is still running.
- **Delete your account.** Use `/acc delete` or `/gacc delete`. These ask for your password, so that someone who takes over your Discord session cannot delete your account.
- **Correct, restrict, or object to use of your data**, or ask a question about it: email [PRIVACY EMAIL].
- **Complain** to your data protection authority if you live in the EU, EEA or UK.

We reply within one month. Nothing the bot does decides anything about you without a person being able to review it, except the automatic actions described in section 7.

Your rights are the same wherever you live. If you cannot use Discord, you can make a request by email.

## 7. Automatic actions

Auto-moderation can delete messages, warn, time out, and, if a server turns this on, kick or ban people, without a person reviewing each action first. Staff members, the server owner and administrators are not kicked or banned automatically. Network rules can apply a ban or other action on a receiving server automatically if that server has set its mode to "auto". A person who is punished automatically gets a message with an Appeal button, and can appeal under section 6 like any other punishment.

## 8. Security

- Passwords are stored as salted Argon2id hashes.
- Two-factor secrets are encrypted with AES-256-GCM. The key is kept outside the database.
- Recovery codes are stored as hashes.
- Unlock sessions exist only in memory.
- The main database is a single SQLite file on the hosting machine. It is not encrypted by the bot, and backups are the operator's responsibility; [DRAFTING NOTE: confirm how backups are made and who can access them].
- No system is perfectly secure.

If we become aware of unauthorised access to data the bot holds, we will notify the affected people and Discord, as the Discord Developer Policy requires.

## 9. Discord's rules

This policy works within the Discord Terms of Service, the Developer Terms and the Discord Developer Policy. The bot uses Discord data only to provide the features described here. It does not use Discord data to profile people or to target them with advertising or marketing, and it does not contact people outside Discord using that data.

## 10. Changes

We will announce material changes in [ANNOUNCEMENT CHANNEL] before they take effect, and the date at the top will change. Continued use after that date means you accept the change.

## 11. Contact

[PRIVACY EMAIL] · [SUPPORT SERVER LINK]
