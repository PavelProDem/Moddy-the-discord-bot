---
title: Privacy Policy
permalink: /privacy-policy/
---
# Privacy Policy

**Bot:** Moddy  
**Operator:** @pavelprodem, Finland, Åland Islands  
**Contact:** moddy.owner@protonmail.com  
**Effective:** 10.12.2026 (DD.MM.YYYY)

This policy explains what the bot stores when you use it on Discord, why, how long, who can see it, and what you can do about it. `/privacy info` in Discord gives a short version of this page.

The bot is run by its operator. Each server's staff decide how the bot is used in that server and are responsible for the moderation decisions made there.

## 1. Who may use the bot

Discord requires users to be at least 13 years old. The bot is for people who meet that requirement and the minimum age of digital consent where they live. If we learn that we hold data about a younger person, we delete it.

## 2. What is stored

The bot stores only what a feature needs. Nothing is stored unless a server turns that feature on or someone uses a command.

**Discord identifiers.** Your Discord user ID, and the IDs of the servers, channels, roles and messages that a feature refers to. Server names are stored with network alerts and in the global log. Usernames and display names are not stored in the bot's database; they may be sent to Google Sheets if a server connects one (section 4).

**Moderation records.** For each warning, timeout, kick, ban, unban and message purge: the target's user ID, the action, the reason written by the moderator, the duration, the date, the moderator's user ID, and any proof. Proof is a file (up to 8 MB), stored in the bot's database with the record, or a link. The person who is punished is sent the record, including who gave it.

**Appeals.** The text you write, the case it concerns, the decision and the reviewer's note.

**Duty and event records.** Duty sessions include your user ID, start and end times, duration and any note entered. Event records include the event type and date, each listed participant's user ID and role (host, co-host, supervisor or attendee), the user ID of the person who logged the event, and a link to the proof post. These records can include members who are listed in an event, including people who only attended.

**Network records.** When a server's staff ban, kick, time out or unban someone through a network (or an appeal lifts a ban or timeout), the bot keeps the target's user ID, the action, the reason, the duration, any proof link, any proof file, the name and ID of the server where it happened, the moderator's user ID, and when it was sent. The moderator's ID is kept in the bot's database but is not sent to receiving servers. A proof file is kept while alerts are queued or being delivered and is removed when it is no longer needed for delivery.

**Accounts (staff only).** For the bot's password-protected commands: your user ID, a salted password hash plus a second hash used to catch look-alike passwords, an encrypted two-factor secret if you enable it, hashed recovery codes, and the date and outcome of sign-in attempts. The bot also keeps temporary failed-attempt and lockout information to limit password guessing. Passwords are never stored in readable form.

**Permits.** Which permit level you or your roles hold, and any exceptions set for you. Actions done with a global permit are written to a global log with the command, the time, the server and its options.

**Privacy requests.** The request you made, any note, and the decision.

**Deletion record.** When personal data is deleted for a person, the bot notes the time, the user ID, the server and the kind of deletion, and nothing else (section 5).

**Support contacts.** Anything you send us by email or in support.

## 3. What is not stored

- General message text is not saved in the bot's database. It passes through the bot's memory: auto-moderation reads it, and if the duplicate-message rule is switched on, a copy is kept in memory for up to about one hour (or for the rule's shorter configured window). The bot's Discord library also holds up to its most recent 1,000 messages in memory, until they are displaced or the bot restarts. The bot does not archive general direct-message conversations, but it may process information you send directly to it through a command or form, including in a direct message, when that feature requires it.
- If a server's staff switch on server logging, the bot can post copies of message edits and deletions to that server's chosen Discord channel. When available, edit logs include the author and user ID, channel, message link, previous text and new text; deletion logs include the author and user ID, channel, message text and attachment filenames. Deleted-message content is available only when Discord's library has the message in its cache. Member logs can include the member's ID and name, account-creation date, join date and roles, as well as join/leave events and nickname and role changes. Voice logs can include the member's ID and name and the voice channels they joined, left or moved between. The bot does not record voice audio. These log posts are in Discord, not the bot's database, and are controlled by that server.
- Event proof is posted to a Discord channel chosen by the server. The bot stores a link to the proof post with the event record. Removing an event or deleting activity data from the bot does not delete that Discord post or its attachment.
- Passwords and recovery codes are not stored in readable form.
- IP addresses are not stored in the bot's own records. Discord and the hosting provider can see IP addresses under their own policies.
- Advertising identifiers, tracking cookies, or analytics about you are not stored.

## 4. Who receives it

**Staff of the server where it was collected.** Each server chooses which features are on and which of its staff can see the results. If staff enable server logging, the resulting log posts—including message content when available—are sent to the Discord channel they chose.

**Other servers, only for network records.** Servers in the same network can be told about a ban, kick, timeout or unban: your user ID, the action, the reason, the duration, any proof (file or link) and the name of the server. Warnings, message purges, automatic moderation actions, duty and event data and the identity of the staff member are not sent to other servers. The universal network includes every server the bot is in. Each receiving server decides what to do: ignore it, show an alert, ask its staff, or apply it, and some apply actions automatically (section 7). Receiving servers can configure alerts to ping selected members or roles. Other servers may keep their own record of what they did.

**Google, only if a server connects a Google Sheet.** The sheet receives the Discord user ID, display name (or the user ID if the bot cannot retrieve the display name), duty minutes and event counts of members who have duty or event records. The sheet belongs to that server. The bot requests removal of your row when you leave the server or request deletion of your data. The removal may take time, for example if Google is unavailable and the bot needs to retry. Copies already saved elsewhere, and Google's version history, are controlled by that server's staff. The bot stops sending updates to a server's sheets as soon as it is removed from that server.

**Service providers.** Discord (the platform the bot runs on), Vortigern Industries (where the bot and its database run, in the USA), Proton Mail (for email replies), and haveibeenpwned.com, which receives only the first five characters of a hash of a new account password to check it against known breaches (the operator can switch this check off).

The bot writes informational messages and warnings or errors to terminal output. The hosting provider says this output is generally not reviewed unless needed to investigate a problem, such as an error. The bot also keeps up to 300 recent warning and error entries in memory for `/owner remote logs`; this buffer is cleared when the bot restarts. Entries include timestamps, severity, logger names and messages, and may include user or server IDs. Recent remote-log entries have secrets redacted; terminal errors may include full tracebacks.

**The operator** can see server-level information and the global log. **Authorities**, if the law requires it.

We do not sell your data, share it with advertising networks or data brokers, or use it to train AI models.

## 5. How long it is kept

| What | How long | Notes |
|---|---|---|
| Moderation records (warnings, timeouts, kicks, purges, unbans) | 1 year by default, then deleted | Each server can change this. |
| Bans | 2 years by default, then deleted | A running temporary ban is kept until it ends. |
| Proof files | Same as the record they belong to | |
| Appeals | 1 month after the decision | Open appeals until decided. |
| Network alerts and records | Usually 90 days | They may remain longer while delivery is queued or in progress, or while a review is pending. Proof files are removed once they are no longer needed for delivery. |
| Duty and event records | Until you leave the server or ask for deletion | No automatic expiry. |
| Staff accounts | Until you delete them | Sign-in history and temporary lockout information are kept while the account exists. |
| Global log | 1 year | |
| Privacy requests | 1 year after they are handled | An approved request to delete everything everywhere also deletes the request itself. |
| Deletion record | 200 days | In a separate file, so a restored old backup does not bring deleted data back. |
| Duplicate-message copies | In memory only; up to about one hour or the shorter configured rule window | Lost on restart. |
| Recent messages in the bot's Discord library | In memory only; up to the most recent 1,000 messages, or until displaced or restart | |
| Recent warning and error messages | In memory until the bot restarts | Up to 300 entries are available to the operator through `/owner remote logs`; secrets are redacted in this buffer. |
| Terminal output | The hosting provider's retention period, if any: [PERIOD] | The bot can write informational messages and warnings or errors; error output may include full tracebacks. |

When you leave a server, your duty and event records there are deleted, your permits there are removed, and the bot requests removal of your row from connected sheets.

### When the bot is removed from a server

The server's data is deleted **3 days** after the removal. Its staff can choose **immediately** instead (`/privacy removal`). Until the deadline, the bot does not delete or change that server's data, and it pauses updates to that server's Google Sheets. If the bot is added back within the 3 days, the pending deletion is cancelled and nothing is lost. After the deadline, the bot deletes the server data described below; that deletion cannot be undone by adding the bot back.

- **Deleted from the bot:** the server's settings, permits, duty and event records, its staff accounts, privacy requests, and the moderation records, proof files and appeals that were not shared through a network.
- **Kept until the whole network is gone:** moderation records and alerts shared through a network, because other servers rely on them. They are deleted once the bot has been removed from every server of that network for the same time. A new member, or the bot being added back to any server of the network, keeps them. Dissolving a network does not delete them by itself. The universal network contains every server, so its shared records stay while the bot is in any server; they are still deleted on that server's retention schedule above. A record with delivery queued or in progress, or with a review pending, may remain longer than 90 days.
- **Not deleted by the bot:** Google Sheets, messages and log posts in Discord, including event-proof posts and their attachments. The bot also does not delete copies other servers have made of network alerts. The global log is kept for 1 year.

The bot stops sending updates to the removed server's Google Sheets while deletion is pending. It does not remove existing sheet contents or Discord posts when it deletes the server's data from its own database.

## 6. Your rights and how to use them

* **See your data and get a copy.** `/privacy mydata` gives a summary and a copy of the data returned for you, visible only to you: a JSON file and, if proof is attached to records about you, a zip with the proof files exactly as they were attached (links are listed in the JSON). The export can include moderation and network records, appeals, duty sessions, event participation and events you logged, moderation actions you carried out, permit information and exceptions, account metadata, privacy requests, deletion-record entries, network-alert ping settings, and global-permit activity. It does not include staff names, other people's data, passwords, two-factor secrets or recovery codes. Proof collections over the export limit may be left out; the JSON says which files were omitted, and you can ask the operator for them.
* **Delete your data.** Use `/privacy request` and choose **Deletion**, then choose this server or everywhere and confirm. Duty and event data are deleted straight away, and removal of your sheet rows is queued; it may take time to complete. Moderation and network records are kept for safety (for example to stop ban evasion) until a person reviews the request. A request about one server is decided by that server's staff. If approved, eligible moderation cases are anonymised and their proof files and appeals are deleted; network records for that server are deleted. A running temporary ban and its identifying record may be kept until it ends. A request about everywhere is decided by the operator. If approved, everything the bot holds about you is permanently deleted from every server, including your accounts, proof files, appeals, permits, the request itself and your user ID; nothing is kept to record that it happened. The bot attempts to lift running temporary bans first. If a request is declined, moderation and network records are kept; duty and event data already deleted and sheet-row removals already requested are not restored. The bot will try to notify you by direct message about the decision, but delivery is not guaranteed. Only one open request per person and scope is processed at a time.
* **Delete your account.** `/acc delete` or `/gacc delete`. They ask for your password and, if 2FA is enabled, your 2FA code.
* **Correct, restrict, or object to use of your data**, or ask a question: (see section 11).
* **Complain** to your data protection authority if you live in the EU, EEA or UK.

We reply within one month. If you cannot use Discord, you can make a request by email.

## 7. Automatic actions

If a server's staff switch it on, auto-moderation can delete messages, warn, time out, and kick or ban without a person reviewing each action first. Staff with a permit level are exempt, and the server owner and administrators are never kicked or banned automatically. The ready-made rule sets never kick or ban. A server can also configure a network to apply incoming bans, kicks, timeouts or unbans automatically; an appeal lifting a timeout or ban can also be applied according to the receiving server's network settings. A person who is punished automatically can appeal the original punishment under section 6. A punishment applied in a receiving server because of a network alert is not separately appealable there; appeal the original network punishment.

## 8. Security

* Passwords are stored as salted Argon2id hashes.
* Two-factor secrets are encrypted with AES-256-GCM. The key is kept outside the database.
* Recovery codes are stored as hashes.
* Unlock sessions exist only in memory.
* The main database is a SQLite file on the hosting machine. Staff-account data is held in two separate SQLite files: one for server accounts and one for global accounts. These files are not encrypted by the bot, and backups are the operator's responsibility; [DRAFTING NOTE: confirm how backups are made, how long they are kept, and who can access them].
* No system is perfectly secure.

If we become aware of unauthorised access to data the bot holds, we will notify the affected people and Discord, as the Discord Developer Policy requires.

## 9. Discord's rules

This policy works within the Discord Terms of Service, the Developer Terms and the Discord Developer Policy. The bot uses Discord data only to provide the features described here. It does not use Discord data to profile people or to target them with advertising or marketing, and it does not contact people outside Discord using that data.

## 10. Changes

We will announce material changes in the support server (see section 11) and announce through the bot (if you have set up the /updates channel) before they take effect, and the date at the top will change. Continued use after that date means you accept the change.

## 11. Contact

moddy.owner@protonmail.com · [Moddy Support Server](https://discord.com/invite/YXURdYJCh8)
