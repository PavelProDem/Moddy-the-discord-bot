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

- **The operator** (@pavelprodem) runs and configures the bot, including its software, Discord token and security keys. The operator has owner-only commands described in section 4 and is the contact for requests about data across all servers.
- **Hosting provider** (Vortigern Industries) hosts Moddy and its data on infrastructure in the United States. The provider says its authorized host-device operator may access the bot’s files, memory or logs only to help the operator, address harm to the hosting device, enforce its service rules, or comply with law. Access is limited to that person and is not logged. The provider says it notifies the operator when such access occurs and within 24 hours after discovering suspected unauthorized access. The provider’s retention period for infrastructure logs is not specified to the operator. 
- **Server staff** choose which bot features to enable and where logs are sent. They decide how to use the bot in their server and are responsible for moderation decisions there.
- **Discord** operates the platform on which the bot runs and handles activity within Discord under its own policies.

## 1. Who may use the bot

Discord requires users to be at least 13 years old. Users must also meet the minimum age of digital consent where they live. The bot does not verify users' ages. If you believe the bot holds data about someone who is below the required age, contact the operator.

## 2. What is stored

The bot stores information needed for features that a server enables or a person uses.

**Discord identifiers and server information.** The bot stores user, server, channel, role and message IDs when a feature needs them. Network records and the global log can include server names. The bot generally uses IDs rather than storing Discord usernames or display names in its database. A display name may be sent to a connected Google Sheet as described in section 4.

**Moderation records.** Warnings, timeouts, kicks, bans, unbans and message purges can be recorded with the affected user's ID, action, reason, duration, date, moderator's ID and any proof. Proof can be a link or a file of up to 8 MB, stored with the case. The bot attempts to send the punished person the case details, including who issued it, by direct message; Discord may prevent delivery. A server may also receive the case in its moderation-log channel.

**Appeals.** An appeal stores your message, the case it concerns, its status and dates, the decision and reviewer's note, and the reviewer's user ID. Open appeals remain until decided. Decided appeals are deleted after 30 days. An appeal can be reviewed by the server that issued the case, by a network's designated reviewers, or by global staff for universal-network cases, depending on the configuration.

**Duty and event records.** Duty records include your user ID, start and end times, duration and any note entered. Event records include the event type and date, listed participants' IDs and roles (host, co-host, supervisor or attendee), and the ID of the person who logged the event. The bot stores a link to the event's proof post. Events can include people who only attended. Proof files or links submitted for an event are posted to a Discord channel chosen by that server; the bot stores the link to the post, not a copy of the event attachment in its database.

**Network records.** When shared through a network, a ban, kick, timeout, unban or timeout lift can create a network record. It includes the target's ID, action, reason, duration, proof link or file, the source server's name and ID, the moderator's ID, and the date. The moderator's ID is kept by the bot but is not sent to receiving servers. A proof file is kept while it is needed for queued or in-progress delivery, then removed. Alerts or reviews that are still pending can keep the underlying network record beyond 90 days.

**Staff accounts.** Password-protected commands use staff accounts. The bot stores the account holder's ID, a salted password hash, a second password-derived hash used to detect similar passwords, account creation and password-change dates, an encrypted two-factor secret if enabled, and hashes of recovery codes. It also stores authentication events and temporary failed-attempt and lockout data, including failure counts, the failure window, lockout expiry and repeated-lockout count. Passwords and recovery codes are not stored in readable form.

**Permits and global activity.** The bot stores permit levels assigned to users or roles and user- or role-specific allow/deny exceptions. Actions allowed by a global permit, changes to global permits, and certain operator commands are written to the global log with details such as the user, command, time, server and options.

**Service restrictions (blacklists).** The operator can restrict a Discord user or server from using bot commands. The bot stores the target's user or server ID, the operator's reason, when the restriction was made, its duration and expiry, the operator's ID, and any optional proof file (up to 8 MB). A permanent restriction has no expiry. This information is held in the main bot database, not in the deletion ledger. It is not included in `/privacy mydata` exports or removed by a per-user or per-server erasure. A restricted user or someone in a restricted server can still use `/privacy info`, `/privacy mydata` and `/privacy request`; the request can be used to ask for deletion, but it does not remove the service-restriction record. Contact the operator by email or through the support server to ask for review or removal of that restriction. Expired entries are removed during a later command-access check; the operator can also remove an entry with `/owner unblacklist`. The operator uses this information for the legitimate interests of protecting the service, enforcing access restrictions and preventing evasion or abuse. The operator can review it; the hosting provider may have limited technical access to the bot's stored files as described above.

**Privacy requests and deletion records.** Privacy requests store the request type, scope, any note, status and decision details. A separate deletion ledger records a timestamp, action type, user ID and server ID (and, where applicable, a short detail) so that deletions can be repeated after an old backup is restored. The ledger does not store the person's other records.

**Database backups.** The operator maintains scheduled encrypted backups of the bot's main database and account databases in a private Google Drive folder. These databases can include the records described in this policy, including active service restrictions. Backups do not include the deletion ledger or encryption keys. The backup schedule and retention limit are configured by the operator; retained files are pruned by count rather than after a fixed period.

**Support contacts.** Information you send to the operator by email or in the support server may be retained to respond to you and handle your request.

## 3. Message handling and server logs

- The bot does not save ordinary message text to its database. It reads messages to run auto-moderation rules. If duplicate-message detection is enabled, normalized message text is held in memory for the configured rule window; the bot's cleanup removes rate-tracking data within about an hour. This data is lost when the bot restarts. The Discord library also caches recent messages in memory (normally up to 1,000); messages are displaced as the cache fills or lost on restart. The bot does not archive ordinary direct-message conversations, but it may process and store information submitted to a command or form, including in a direct message, when that feature requires it.
- If staff configure server logging and leave the logging feature enabled, the bot can post log messages to the chosen Discord channels. **Message logs:** edits can include the author and ID, channel, message link, and text before and after the edit. Deletions can include the channel and, if the deleted message is in the bot's cache, the author and ID, message text and attachment filenames. If it is not cached, the bot cannot include those details. Bulk-deletion logs show the channel and number of deleted messages. **Member logs:** join logs include the member ID and account-creation date; leave logs can include the member ID, join date and roles; nickname and role-change logs identify the member and show the change. **Voice logs:** identify the member and voice channels joined, left or moved between. The bot does not record voice audio. These log posts are in Discord, not the bot's database, and the server controls channel access and retention.
- Event proof is posted to a channel chosen by the server. Deleting an event or removing activity data from the bot does not delete the proof post or attachment in Discord.
- The bot does not store IP addresses in its own records. Discord and the hosting provider may process IP addresses under their own policies.
- The bot does not use advertising identifiers, tracking cookies or analytics about you.

## 4. Who receives information

**Server staff and people with channel access.** Each server decides which features are enabled and who can see its records. If server logging is enabled, its log posts—including message content when available—are sent to the server's chosen channels. Moderation cases may also be posted to the server's moderation-log channel, and event proof is posted to its chosen proof channel.

**Other servers in a network.** Depending on the source server's sharing settings, other servers in the same network can receive a ban, kick, timeout, unban or timeout-lift alert, including the target's ID, action, reason, duration, proof (file or link) and source server's name. They do not receive the source moderator's ID, warnings, message purges, automatic-moderation actions, or duty and event data. The universal network includes every server the bot is in. Each receiving server chooses whether to ignore, show, review or automatically apply an incoming action, separately for bans, kicks, timeouts and unbans. It can configure alerts to ping selected members or roles. Staff can configure different handling for a target who is staff in the receiving server. A receiving server may keep its own record of its decision or action.

**Google, if a server connects a Google Sheet.** The sheet receives the Discord ID and the fields the server maps, such as a display name, duty minutes and event counts. If the bot cannot retrieve a display name, it can use the user ID instead. The sheet belongs to that server. When you leave or request deletion, the bot queues removal of your row; updates are processed by a background sync and may be delayed or retried if Google is unavailable. Copies saved elsewhere and Google's version history are controlled by that server's staff. While deletion is pending after the bot is removed from a server, the bot pauses updates to that server's sheets. The bot does not delete the sheet itself or its existing contents when it deletes its own records.

**Service providers.** Discord (the platform), Vortigern Industries (the host, located in the USA), Google (for connected Sheets and encrypted database backups in Google Drive), Proton Mail by Proton AG (for email replies; information transmitted through email may be processed under its [Privacy Policy](https://proton.me/legal/privacy) and [Proton Mail Privacy Policy](https://proton.me/mail/privacy-policy)), and haveibeenpwned.com. When the optional password-breach check is enabled, haveibeenpwned.com receives only the first five characters of a hash of a new password. The operator can switch this check off. Google Drive stores the encrypted backup file; the operator keeps the backup-encryption key separately. The host temporarily creates unencrypted database snapshots before encrypting them for upload.

**The operator.** Owner-only commands let the operator list the servers the bot is in and see server-level details such as the server owner, creation and bot-join dates, member/channel/role counts, bot permissions, connected networks and configured features. The operator can read the global log and recent warning/error buffer, send announcements to configured updates channels, grant global permits, review universal-network appeals, manage service restrictions, access configured database backups, and decide deletion requests covering all servers. For an everywhere deletion request, the operator can see the person's punishment history (up to 25 entries) and their request note. Reports about global staff are delivered to the configured report channel. The report message includes the reported staff member, category, reason and optional proof, but omits the reporter's Discord ID and originating server; access to the channel is controlled by its Discord permissions. The operator can use bot commands in any server, including where a feature or module is switched off or local permits would not allow the command, subject to Discord's own permissions and the bot's safety checks. This can let the operator access information available to that server's staff or take moderation actions there.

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
| Operator audit entries for adding/removing service restrictions | Up to 1 year | Entries can include the target ID and duration. An approved everywhere erasure may remove entries that identify that user; server IDs in entries are not covered by a user's erasure. |
| Deletion ledger | 200 days | A separate file used to repeat deletions after restoration of an old backup. It records deletion actions, not blacklist decisions, and is automatically trimmed after 200 days. |
| Encrypted database backups | Up to the configured number of files (14 by default); no fixed time period | Backups are scheduled and retained by a count-based limit. A backup can retain deleted or expired database records until that file is pruned or deleted. |
| Duplicate-detection and rate-tracking data | In memory; up to about 1 hour, or the shorter configured rule window | Lost on restart. |
| Discord library's recent-message cache | In memory; normally up to 1,000 recent messages | Messages are displaced as the cache fills; cache is lost on restart. |
| Recent warning and error entries | In memory until restart; up to 300 entries | Available to the operator through `/owner remote logs`; configured secrets and token-like strings are redacted. |
| Terminal output | In memory until restart; up to 300 entries | May include informational messages, warnings, errors and full error tracebacks; lines may contain user or server IDs. |

When the bot detects that you leave a server, it removes your duty and event records there, removes your user permit assignments there, and queues removal of your Google Sheets row. This depends on the bot receiving the leave event while running; a delayed or unavailable sheet sync can delay row removal.

### When the bot is removed from a server

The server's own data is scheduled for deletion **3 days** after removal by default. Its staff can instead choose immediate deletion using `/privacy removal`. While deletion is pending, the bot pauses updates to that server's Google Sheets. If the bot is added back before the deadline, the pending deletion is cancelled and the server's data remains. Once deletion has taken place, adding the bot back does not restore that data.

- **Deleted from the bot:** that server's settings, permits, duty and event records, staff accounts, privacy requests, and moderation cases, proof files and appeals that were not shared through a network.
- **Kept until the network is gone:** network-shared moderation cases and alerts remain while any server in that network is still active or has not passed its removal deadline. They are deleted after every server in that network has passed its deadline or left. Adding a server to the network or adding the bot back can keep those records. Dissolving a network alone does not delete them. Shared moderation cases remain subject to the retention settings of the server that created them; pending deliveries or reviews can also delay removal.
- **Not deleted by the bot:** Google Sheets and messages or log posts already in Discord, including event-proof posts and attachments, and copies other servers have made of network alerts. The global log is retained on its own one-year schedule.

## 6. Your rights and how to use them

**Get a copy.** Use `/privacy mydata` for a private summary and export, either for the current server or everywhere. The export can include moderation and network records about you, their proof links and attached proof files, appeals, duty sessions, event participation and events you logged, user-level permits and exceptions, account metadata (creation/password-change dates, 2FA status and unused recovery-code count), privacy requests, deletion-ledger entries, network-alert ping settings, global-permit activity, and a list of moderation actions you carried out (type and date only). It may also show counts of appeals you decided. Staff names, other people's data, passwords, two-factor secrets, recovery codes and account sign-in history are not included. Proof files are provided exactly as attached when possible. Large exports may be split into several files; proof files beyond the export limit are listed as omitted in the JSON, and you can ask the operator for a copy. Links are listed in the JSON; a linked file is not included as an attachment.

You can also use `/privacy request` and choose **Access** to request a copy; this records the completed access request. You do not need to make an access request to use `/privacy mydata`.

**Request deletion.** Use `/privacy request`, choose **Deletion**, select this server or everywhere, and confirm. Duty and event data are deleted when you confirm, and sheet-row removal is queued. This happens before staff or the operator decide whether moderation or network records should be deleted. If a later deletion request is declined, already-deleted duty/event data and already-requested sheet removals are not restored.

A server-level request is reviewed by that server's staff. If approved, inactive moderation cases about you are anonymised, their proof files and appeals are deleted, and network records originating from that server about you are deleted. A temporary-ban case that is still active is retained until the ban ends. If declined, the decision and reason are sent to you by direct message when possible; already-removed activity data is not restored.

An everywhere request is reviewed by the operator. If approved, the bot attempts to lift running temporary bans first; if a lift fails, it may need to be lifted manually by that server's staff. The bot then deletes the records it holds about you across servers, including accounts, moderation and network records, proof files, appeals, permits, privacy requests and your ID from other people's records. The request itself is deleted. An active service-restriction record is not removed by this process; contact the operator to request review or removal of that restriction. The separate deletion ledger still keeps a deletion entry with your user ID and the deletion action for up to 200 days so the deletion can be repeated if an old backup is restored. This ledger is not an undeleteable blacklist log: it records deletion actions, is trimmed after 200 days, and does not record blacklist decisions. The operator attempts to notify you by direct message before carrying out an approved everywhere deletion; delivery is not guaranteed. If the request is declined, a direct message with the reason is attempted, but the duty/event data and sheet removals already processed or queued are not undone.

You can have one open deletion request for everywhere and one open deletion request per server at a time. The bot may not create a review request if it holds no moderation or network records about you and you provided no note requiring review.

**Delete a staff account.** Use `/acc delete` for the current server account or `/gacc delete` for the global account. The bot asks for your password and, if 2FA is enabled, your 2FA code. Account deletion removes the account, recovery codes and lockout data; a deletion authentication event may remain in sign-in history for up to 180 days.

To correct, restrict or object to use of your data, or ask a question, contact moddy.owner@protonmail.com. You can also complain to your data-protection authority if you live in the EU, EEA or UK. If you cannot use Discord, you can contact the operator by email. We aim to reply within one month.

## 7. Automatic actions

If enabled by a server's staff, auto-moderation can delete messages, warn, time out, kick or ban people without a person reviewing each action first. Staff with any permit level are exempt from auto-moderation. The server owner and administrators are not kicked or banned automatically. The ready-made rule sets do not kick or ban, though staff can configure rules to do so. A person punished automatically can appeal the original punishment.

A server can also configure its network to alert, request review of, ignore or automatically apply incoming bans, kicks, timeouts and unbans. A timeout lift or unban can also be applied when it matches an action previously applied through that network. Network actions applied in a receiving server are recorded there as non-appealable cases; appeal the original network punishment instead.

## 8. Security

- Passwords are stored as salted Argon2id hashes. A separate password-derived hash is used to detect similar passwords.
- Two-factor secrets are encrypted with AES-256-GCM. The encryption key is kept outside the database files.
- Recovery codes are stored as hashes.
- Unlock sessions exist only in memory.
- The main database is a SQLite file. Server-account and global-account data are held in separate SQLite files (`accounts.db` and `global_accounts.db`). The live database files are not encrypted by the bot. The operator maintains scheduled database backups, encrypted with AES-256-GCM before upload to a private Google Drive folder. The operator configures the schedule and file-count retention limit; the code's default retention is 14 files. The encryption key and deletion ledger are not included in backups. Temporary unencrypted database snapshots are created on the host before encryption and upload. Google Drive backups may retain records that have already been removed from the live databases until the relevant backup files are pruned or deleted. Access to the Drive folder, OAuth credentials and encryption key is controlled by the operator.
- The bot keeps up to 300 recent warning/error entries in memory. The remote buffer redacts configured secrets, private-key blocks and token-like strings, but this should not be treated as a guarantee that every sensitive value is removed. Terminal errors may contain full tracebacks.
- No system is perfectly secure.

If the operator becomes aware of unauthorised access to data held by the bot, the operator will notify affected people where they can be reached and Discord as required by applicable rules, including the Discord Developer Policy.

## 9. Discord's rules

The bot is intended to use Discord data only to provide the features described in this policy. It does not use Discord data to profile people or target them with advertising or marketing, and it does not contact people outside Discord using Discord data.

## 10. Changes

The operator may update the Policy as the Service or its privacy-related points change. Material changes will be announced in the support server (see section 11) and announce through the bot (if you have set up the /updates channel) about 14 days before they take effect, where reasonably practicable, and the effective date above will be updated. If you do not agree to revised Policy, stop using the Service. Continued use after that date means you accept the change.

## 11. Contact

Questions about the Policy can be sent to **moddy.owner@protonmail.com** or raised in the [Moddy Support Server](https://discord.com/invite/kh84jKHMDQ).
