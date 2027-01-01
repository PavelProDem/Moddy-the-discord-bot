---
title: Privacy Policy
permalink: /privacy-policy/
---
# Privacy Policy

**Bot:** Moddy  
**Operator:** @pavelprodem, Finland    
**Contact:** moddy.owner@protonmail.com · [Moddy Support Server](https://discord.com/invite/kh84jKHMDQ)  
**Effective:** 01.01.2027

This policy explains what Moddy stores when you use it on Discord, why, how long, who can see it, and what you can do about it. It applies to people who use the bot's commands, are moderated by it, appeal a punishment, or are on a server where its features are enabled. `/privacy info` gives a short version in Discord.

## Who is who

- **The operator** (@pavelprodem) runs and configures Moddy and handles requests about data across all servers.
- **Hosting provider** (Vortigern Industries) hosts Moddy in the United States. Its authorized host-device operator may access the bot's files, memory or logs for support, device security, service-rule enforcement or legal compliance. The provider says it notifies the operator of such access and within 24 hours after discovering suspected unauthorized access.
- **Server staff** choose which bot features to enable and where logs are sent. They decide how to use the bot in their server and are responsible for moderation decisions there.
- **Discord** operates the platform on which the bot runs and handles activity within Discord under its own policies.

## 1. Who may use the bot

Discord requires users to be at least 13 years old. Users must also meet the minimum age of digital consent where they live. The bot does not verify users' ages. If you believe the bot holds data about someone who is below the required age, contact the operator.

## 2. What is stored

The bot stores information needed for features that a server enables or a person uses.

**Discord identifiers and server information.** The bot stores user, server, channel, role and message IDs when needed. Network records and the global log can include server names. A display name may be sent to a connected Google Sheet as described in section 4.

**Moderation records.** Warnings, timeouts, kicks, bans, unbans and message purges can be recorded with the affected user's ID, action, reason, duration, date, moderator's ID and any proof. Proof can be a link or a file of up to 8 MB, stored with the case. The bot attempts to send the punished person the case details, including who issued it, by direct message; Discord may prevent delivery. A server may also receive the case in its moderation-log channel.

**Appeals.** An appeal stores your message, the case it concerns, its status and dates, the decision and reviewer's note, and the reviewer's user ID. Open appeals remain until decided. Decided appeals are deleted after 30 days. An appeal can be reviewed by the server that issued the case, by a network's designated reviewers, or by global staff for universal-network cases, depending on the configuration.

**Duty and event records.** Duty records include your user ID, start and end times, duration and any note entered. Event records include the event type and date, listed participants' IDs and roles (host, co-host, supervisor or attendee), and the ID of the person who logged the event. The bot stores a link to the event's proof post. Events can include people who only attended. Proof files or links submitted for an event are posted to a Discord channel chosen by that server; the bot stores the link to the post, not a copy of the event attachment in its database.

**Network records.** When shared through a network, a ban, kick, timeout, unban or timeout lift can create a network record. It includes the target's ID, action, reason, duration, proof link or file, the source server's name and ID, the moderator's ID, and the date. The moderator's ID is kept by the bot but is not sent to receiving servers. A proof file is kept while it is needed for queued or in-progress delivery, then removed. Alerts or reviews that are still pending can keep the underlying network record beyond 90 days.

**Staff accounts.** The bot stores the account holder's ID, password hashes, account creation and password-change dates, an encrypted two-factor secret if enabled, recovery-code hashes, and sign-in and temporary lockout records.

**Permits and global activity.** The bot stores permit levels assigned to users or roles and user- or role-specific allow/deny exceptions. Actions allowed by a global permit, changes to global permits, and certain operator commands are written to the global log with details such as the user, command, time, server and options.

**Service restrictions (blacklists).** The operator may restrict a user or server from using bot commands based on legitimate interests in protecting the service and enforcing access restrictions. The main database stores the target ID, reason, duration (including permanent restrictions), date, operator ID and optional proof. The restriction is excluded from access copies and remains after a data-erasure request; it expires or the operator can remove it. Restricted users can still use `/privacy info` and `/privacy request` to request a data copy or deletion. Contact the operator by email or through the support server to request review or removal.

**Privacy requests and deletion records.** Privacy requests store the type, scope, any note, status and decision details. A separate deletion ledger records identifiers and deletion actions so deletions can be repeated if an old database backup is restored.

**Database backups.** The operator maintains scheduled encrypted backups of the bot's main database and account databases in a private Google Drive folder. These databases can include the records described in this policy, including active service restrictions.

**Support contacts.** Information you send to the operator by email or in the support server may be retained to respond to you and handle your request.

## 3. Message handling and server logs

- The bot processes messages in memory for moderation but does not store ordinary message text in its database. Duplicate detection and recent-message caches are temporary. Information submitted to commands or forms may be stored when needed for that feature.
- If enabled by server staff, logging can post message edits and deletions, member changes, and voice-channel activity to selected Discord channels. These logs are stored in Discord, where the server controls access and retention; voice audio is not recorded.
- Event proof is posted to a channel chosen by the server. Deleting an event or removing activity data from the bot does not delete the proof post or attachment in Discord.
- The bot does not store IP addresses or use advertising identifiers or tracking cookies. Discord and the host may process IP addresses under their own policies.

## 4. Who receives information

**Server staff and people with channel access.** Each server decides which features are enabled and who can see its records. If server logging is enabled, its log posts—including message content when available—are sent to the server's chosen channels. Moderation cases may also be posted to the server's moderation-log channel, and event proof is posted to its chosen proof channel.

**Other servers in a network.** Depending on the source server's sharing settings, other servers in the same network can receive a ban, kick, timeout, unban or timeout-lift alert, including the target's ID, action, reason, duration, proof (file or link) and source server's name. They do not receive the source moderator's ID, warnings, message purges, automatic-moderation actions, or duty and event data. The universal network includes every server the bot is in. Each receiving server chooses whether to ignore, show, review or automatically apply an incoming action, separately for bans, kicks, timeouts and unbans. It can configure alerts to ping selected members or roles. Staff can configure different handling for a target who is staff in the receiving server. A receiving server may keep its own record of its decision or action.

**Google, if a server connects a Google Sheet.** The sheet receives the Discord ID and the fields the server maps, such as a display name, duty minutes and event counts. If the bot cannot retrieve a display name, it can use the user ID instead. The sheet belongs to that server. When you leave or request deletion, the bot queues removal of your row; updates are processed by a background sync and may be delayed or retried if Google is unavailable. Copies saved elsewhere and Google's version history are controlled by that server's staff. While deletion is pending after the bot is removed from a server, the bot pauses updates to that server's sheets. The bot does not delete the sheet itself or its existing contents when it deletes its own records.

**Service providers.** Discord (the platform), Vortigern Industries (the host, located in the USA), Google (for connected Sheets and encrypted database backups), Proton Mail (for email replies; see its [Privacy Policy](https://proton.me/legal/privacy) and [Mail Privacy Policy](https://proton.me/mail/privacy-policy)), and haveibeenpwned.com (which receives the first five characters of a new password's hash when the optional breach check is used).

**The operator.** The operator can access bot records and server information, manage global permits and service restrictions, review network appeals and deletion requests, and access backups and operational logs. The operator can also use bot commands across servers, including where a feature is disabled or local permits would not allow access, subject to Discord permissions and the bot's safety checks. Global staff reports go to the configured report channel and include the report and any proof, but not the reporter's identity or originating server.

**Authorities**, if disclosure is required by law.

We do not sell personal data, share it with advertising networks or data brokers, or use it to train AI models.

## 5. How long information is kept

| Information | Retention | Notes |
|---|---|---|
| Warnings, timeouts, kicks, purges and other non-ban moderation records | 1 year by default | Server staff can change the period, including keeping records until manually removed. |
| Ban records | 2 years by default | Server staff can change the period. A temporary ban that is still running is not removed by routine retention cleanup. |
| Moderation proof files | With the case | Deleted with the case, subject to the temporary-ban and deletion rules below. |
| Decided appeals | 30 days after decision | Open appeals remain until decided. |
| Network records | 90 days after creation | May remain longer while delivery or review is pending. Proof files are removed when no longer needed for delivery. |
| Duty and event records | Until you leave the server or request deletion | No automatic expiry. The bot removes them when it detects that you leave. |
| Staff accounts | Until deleted | Authentication events are retained for up to 180 days. Failed-attempt and lockout data is retained while the account exists. |
| Global log | 1 year | Includes actions authorized by global permits and certain operator actions. |
| Completed privacy requests | 1 year after handling | An approved everywhere deletion also deletes the request itself. |
| Service-restriction records | Until unblacklisted or the stated duration expires; permanent restrictions have no expiry | Expired entries are removed during a later command-access check. The active restriction record is not removed by per-user or per-server erasure. |
| Operator audit entries for service restrictions | Up to 1 year | May include the target ID and duration. |
| Deletion ledger | 200 days | |
| Encrypted database backups | Up to the configured number of files (14 by default); no fixed time period | Backups are scheduled and retained by a count-based limit. A backup can retain deleted or expired database records until that file is pruned or deleted. |
| Duplicate-detection and rate-tracking data | In memory; up to about 1 hour, or the shorter configured rule window | Lost on restart. |
| Discord library's recent-message cache | In memory; normally up to 1,000 recent messages | Messages are displaced as the cache fills; cache is lost on restart. |
| Recent warning and error entries | In memory until restart; up to 300 entries | Available to the operator and may contain user or server IDs. |
| Terminal output | In memory until restart; up to 300 entries | May include errors and user or server IDs. |

When the bot detects that you leave a server, it removes your duty and event records there, removes your user permit assignments there, and queues removal of your Google Sheets row. This depends on the bot receiving the leave event while running; a delayed or unavailable sheet sync can delay row removal.

### When the bot is removed from a server

The server's own data is scheduled for deletion **3 days** after removal by default. Its staff can instead choose immediate deletion using `/privacy removal`. While deletion is pending, the bot pauses updates to that server's Google Sheets. If the bot is added back before the deadline, the pending deletion is cancelled and the server's data remains. Once deletion has taken place, adding the bot back does not restore that data.

- **Deleted from the bot:** that server's settings, permits, duty and event records, staff accounts, privacy requests, and moderation cases, proof files and appeals that were not shared through a network.
- **Kept until the network is gone:** network-shared moderation cases and alerts remain while any server in that network is still active or has not passed its removal deadline. They are deleted after every server in that network has passed its deadline or left. Adding a server to the network or adding the bot back can keep those records. Dissolving a network alone does not delete them. Shared moderation cases remain subject to the retention settings of the server that created them; pending deliveries or reviews can also delay removal.
- **Not deleted by the bot:** Google Sheets and messages or log posts already in Discord, including event-proof posts and attachments, and copies other servers have made of network alerts. The global log is retained on its own one-year schedule.

## 6. Your rights and how to use them

**Get a copy.** Use `/privacy request` and choose **Access**, then select this server or everywhere. The bot privately sends a summary and export and records the request as completed; no approval is needed. The export can contain your moderation and network records and proof, appeals, activity and event records, permits, account metadata, privacy requests, and relevant global activity. It may include attached proof files; large exports can be split, and any proof too large to include is identified in the JSON. The export contains no credentials or other people's records. Links are listed but linked files are not attached.

**Request deletion.** Use `/privacy request`, choose **Deletion**, select this server or everywhere, and confirm. Duty and event data are deleted when you confirm, and sheet-row removal is queued. This happens before staff or the operator decide whether moderation or network records should be deleted. If a later deletion request is declined, already-deleted duty/event data and already-requested sheet removals are not restored.

A server-level request is reviewed by that server's staff. If approved, inactive moderation cases about you are anonymised, their proof files and appeals are deleted, and network records originating from that server about you are deleted. A temporary-ban case that is still active is retained until the ban ends. If declined, the decision and reason are sent to you by direct message when possible; already-removed activity data is not restored.

An everywhere request is reviewed by the operator. If approved, the bot attempts to lift running temporary bans first; failed lifts may need to be handled by server staff. The bot then deletes your records across servers, including accounts, moderation and network records, proof files, appeals, permits, the request itself, and references to you in other people's records. The service-restriction record remains and can be reviewed or removed separately by contacting the operator. The deletion-ledger entry described above is retained after the erasure. The operator attempts to notify you by direct message before carrying out an approved request; delivery is not guaranteed. If declined, already-deleted activity data and queued sheet removals are not restored.

You can have one open deletion request for everywhere and one open deletion request per server at a time. The bot may not create a review request if it holds no moderation or network records about you and you provided no note requiring review.

**Delete a staff account.** Use `/acc delete` for the current server account or `/gacc delete` for the global account. The bot asks for your password and, if 2FA is enabled, your 2FA code. Account deletion removes the account, recovery codes and lockout data; a deletion authentication event may remain in sign-in history for up to 180 days.

To correct, restrict or object to use of your data, or ask a question, contact moddy.owner@protonmail.com. You can also complain to your data-protection authority if you live in the EU, EEA or UK. If you cannot use Discord, you can contact the operator by email. We aim to reply within one month.

## 7. Automatic actions

If enabled by a server's staff, auto-moderation can delete messages, warn, time out, kick or ban people without a person reviewing each action first. Staff with any permit level are exempt from auto-moderation. The server owner and administrators are not kicked or banned automatically. The ready-made rule sets do not kick or ban, though staff can configure rules to do so. A person punished automatically can appeal the original punishment.

A server can also configure its network to alert, request review of, ignore or automatically apply incoming bans, kicks, timeouts and unbans. A timeout lift or unban can also be applied when it matches an action previously applied through that network. Network actions applied in a receiving server are recorded there as non-appealable cases; appeal the original network punishment instead.

## 8. Security

- Passwords and recovery codes are stored as hashes. Two-factor secrets are encrypted, and their key is kept separately from the database.
- Live database files are not encrypted by the bot. The operator maintains scheduled encrypted backups in a private Google Drive folder. Backups exclude the deletion ledger and encryption keys and may retain records deleted from the live database until pruned. Temporary unencrypted snapshots are created on the host before upload.
- Recent warning/error entries and terminal output are held in memory until restart and may contain user or server IDs.
- No system is perfectly secure.

If the operator becomes aware of unauthorised access to data held by the bot, the operator will notify affected people where they can be reached and Discord as required by applicable rules, including the Discord Developer Policy.

## 9. Discord's rules

The bot is intended to use Discord data only to provide the features described in this policy. It does not use Discord data to profile people or target them with advertising or marketing, and it does not contact people outside Discord using Discord data.

## 10. Changes

The operator may update the Policy as the Service or its privacy-related points change. Material changes will be announced in the support server (see section 11) and announce through the bot (if you have set up the /updates channel) about 14 days before they take effect, where reasonably practicable, and the effective date above will be updated. If you do not agree to revised Policy, stop using the Service. Continued use after that date means you accept the change.

## 11. Contact

Questions about the Policy can be sent to **moddy.owner@protonmail.com** or raised in the [Moddy Support Server](https://discord.com/invite/kh84jKHMDQ).
