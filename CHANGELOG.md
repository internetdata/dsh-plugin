# Changelog

What each release changed for you, newest first. Each line is a commit's summary, linked to its full description and diff.

## 1.1.8 - 2027-01-02

### Fixes

- `internetdata-database-files`: say that whatever you publish that builds on an Open database's data, such as your own database with it merged in, keeps its license and says what you changed ([`8339b8a`](https://github.com/internetdata/dsh-plugin/commit/8339b8a64c60e4f5f92df8752dfc6cae35c54216))

## 1.1.7 - 2026-12-31

### Fixes

- Skills: call a count of privacy relays partial only where flagged addresses were left out of the answer ([`1b5f3d1`](https://github.com/internetdata/dsh-plugin/commit/1b5f3d1dcb9288e708a230b9abf1ecac1c6c7496))
- Skills: count relays from the rows of the first call, since asking again can count against your quota again ([`1b5f3d1`](https://github.com/internetdata/dsh-plugin/commit/1b5f3d1dcb9288e708a230b9abf1ecac1c6c7496))
- Skills: say where to read whether a DNS server looks names up for anybody ([`1b5f3d1`](https://github.com/internetdata/dsh-plugin/commit/1b5f3d1dcb9288e708a230b9abf1ecac1c6c7496))

## 1.1.6 - 2026-12-31

### Fixes

- `internetdata-database-files`: say what the Open databases' license asks, which is only of people who share the data itself or publish a changed copy of it ([`279817f`](https://github.com/internetdata/dsh-plugin/commit/279817f92504b6a04b9b92dc59b8c3d0beeaed2a))
- Skills: call a server that answers DNS a DNS server, and an open one only where it looks names up for anybody ([`279817f`](https://github.com/internetdata/dsh-plugin/commit/279817f92504b6a04b9b92dc59b8c3d0beeaed2a))
- Skills: say that a privacy relay can be a company's web gateway, and that a count of relays is partial where the list was cut short ([`279817f`](https://github.com/internetdata/dsh-plugin/commit/279817f92504b6a04b9b92dc59b8c3d0beeaed2a))
- Skills: ask for every row on the first call, since asking again can count against your quota again ([`279817f`](https://github.com/internetdata/dsh-plugin/commit/279817f92504b6a04b9b92dc59b8c3d0beeaed2a))

## 1.1.5 - 2026-12-30

### Fixes

- Skills: say how many addresses of a hosting or proxy count are privacy relays, whose people only have a privacy setting on ([`c5d7351`](https://github.com/internetdata/dsh-plugin/commit/c5d7351f9595ee10d2d500dacdf38206bea674bb))
- Skills: say that lookups past the quota are billed without end where your organization has no hard limit ([`c5d7351`](https://github.com/internetdata/dsh-plugin/commit/c5d7351f9595ee10d2d500dacdf38206bea674bb))
- `database-files`: say how to have each new build of a database sent to your own storage or a webhook ([`c5d7351`](https://github.com/internetdata/dsh-plugin/commit/c5d7351f9595ee10d2d500dacdf38206bea674bb))

## 1.1.4 - 2026-12-29

### Fixes

- Ask for a working key when yours is refused and `auth` is `key`. Harness told you to sign in again, and that mode has no sign-in ([`b728872`](https://github.com/internetdata/dsh-plugin/commit/b7288722ba83d8f08c0726a6698e8bfebfa662a2))

## 1.1.3 - 2026-12-29

### Fixes

- Skills: count an address under every kind it is, not its first alone ([`19a0dac`](https://github.com/internetdata/dsh-plugin/commit/19a0dac6632f9713d00f37de5ee4df65e6459af8))
- Skills: say before a file goes that a free key has only 10 of its addresses checked ([`19a0dac`](https://github.com/internetdata/dsh-plugin/commit/19a0dac6632f9713d00f37de5ee4df65e6459af8))

## 1.1.2 - 2026-12-29

### Fixes

- Skills: ask before more than 50 lookups go past the quota, domains and ASNs too, and tell a bot that only claims its name ([`070c6fd`](https://github.com/internetdata/dsh-plugin/commit/070c6fd510780443bb0c32bb54e7d376e6e822b6))

## 1.1.1 - 2026-12-29

### Fixes

- Skills: ask before a long list goes past the quota, since that can be billed ([`4c72eb6`](https://github.com/internetdata/dsh-plugin/commit/4c72eb6bf3f00c4cf11b048813a44881ae8f1dff))

## 1.1.0 - 2026-12-29

### Features

- Skills: read a list answered short, look up several domains or ASNs at once, and hand a file over whole ([`d2e22fc`](https://github.com/internetdata/dsh-plugin/commit/d2e22fcb286968d8f5a8a1503ffa144c21bf25f7))

## 1.0.1 - 2026-12-29

### Fixes

- review-traffic: say plainly that a low ISP proxy match is the least sure one ([`717d820`](https://github.com/internetdata/dsh-plugin/commit/717d8208d541b1a4ce8893f40fd427631562ef62))

## 1.0.0 - 2026-12-28

### Features

- Look up IP addresses, ASNs and domains from DeepSeek Harness ([`57abb1b`](https://github.com/internetdata/dsh-plugin/commit/57abb1bf4c8b8afcc5d089e3dea5ef973dad5619))
