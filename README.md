# [<img src="https://s3.internetdata.io/internetdata-public/brand/mark.svg" alt="InternetData" height="28"/>](https://internetdata.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) InternetData Plugin for DeepSeek Harness

[![npm](https://img.shields.io/npm/v/@internetdata/dsh-plugin)](https://www.npmjs.com/package/@internetdata/dsh-plugin)
[![license](https://img.shields.io/github/license/internetdata/dsh-plugin)](LICENSE)

The official [InternetData](https://internetdata.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin) plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness).

Ask about an IP address, a list of them, a domain or an AS from a conversation: where an address is, whose network it's on, whether it's a VPN, a proxy, Tor or a hosting provider, a domain's DNS records, or an AS's prefixes. You can also ask about InternetData's databases, such as what is inside each and whether a copy you downloaded is intact.

## Getting Started

Add it to the profile you use, `web` here, and start Harness again. Harness installs plugins with [pnpm](https://pnpm.io), so have that on your machine first.

```console
dsh plugin --profile web add @internetdata/dsh-plugin
```

Then open **Plugins**, pick **InternetData** and press **Connect InternetData**. Your browser opens InternetData, where you sign in and pick the API key Harness should use. Harness never sees the key: our MCP server uses it on your behalf. You'll need an InternetData account, and a free one needs no card: [sign up here](https://app.internetdata.io/auth/signup?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin).

A free key answers where an address is, its network and reverse DNS name, and whether it's Tor, a privacy relay or anycast. A [paid plan](https://internetdata.io/pricing?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin), at the volume you need, answers more.

### With a key instead

The sign-in ends in a browser on the machine Harness runs on. If yours runs somewhere else, give it a key: put it in the environment Harness starts in as `INTERNETDATA_API_KEY`, and set `auth` to `key` in the plugin's settings, or in your profile's `cordis.patch.yml`:

```yaml
- id: internetdata
  config:
    auth: key
```

## What's in it

- The InternetData MCP server at `https://mcp.internetdata.io/mcp`, with fourteen tools that only read: `lookup_ip`, `lookup_ips`, `lookup_asn`, `lookup_asns`, `lookup_domain`, `lookup_domains`, `lookup_provider`, `check_file`, `list_rows` and `my_entitlement` for lookups, and `list_databases`, `database_metadata`, `database_checksum` and `list_downloads` for the databases.
- Five skills that say how to use them well:
  - `internetdata-check-ips` looks up one address or a list.
  - `internetdata-review-traffic` screens an export or a log for anonymized traffic, keeping each answer next to its record.
  - `internetdata-investigate-domain-or-as` looks into a domain's DNS, ranges and disposable flag, or an AS's operator and prefixes.
  - `internetdata-database-files` answers which databases you hold, how big they are, whether your copy is intact and why a download failed.
  - `internetdata-analyze-database` explains a database's columns and sample rows, and analyzes a downloaded copy.

## Try it

- "Where is 8.8.8.8, and whose network is it on?"
- "Check these addresses for VPNs, proxies and Tor: 45.83.91.1, 185.220.101.1, 8.8.8.8"
- "Does example.com have a mail server, and is it a disposable email domain?"
- "Who operates AS15169?"

## Settings

| Setting | Default | What it does |
|---|---|---|
| `auth` | `sign-in` | `sign-in` opens InternetData in your browser. `key` sends the key in `INTERNETDATA_API_KEY`. |
| `toolLoading` | `on-demand` | `on-demand` loads the tools when a conversation needs them. `eager` sends them with every request. |
| `url` | `https://mcp.internetdata.io/mcp` | The MCP server. |

## What it sends

Harness sends the addresses, domains, AS numbers and database IDs you ask about, the names of VPN services, and the user agent beside an address in what you share, to `https://mcp.internetdata.io/mcp`, which calls the InternetData API with your key and returns the answer.

If you have it check a file, the whole file goes there, with whatever else is in it. We delete the file once it's read, and the checked copy within two days.

Each request is logged against that key as any API call is. Our privacy policy is at [internetdata.io/privacy](https://internetdata.io/privacy?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin), and questions go to support@internetdata.io.

DeepSeek calls Harness a developer preview and warns that it still changes. This plugin is tested on 0.4.0-rc.1. If a newer Harness breaks it, please [open an issue](https://github.com/internetdata/dsh-plugin/issues).

## Other Libraries

There are official InternetData client libraries available for many languages including PHP, Python, Go, Java, and Ruby. See our GitHub at https://github.com/internetdata for more.

## About InternetData

Geolocation, anonymity, ownership, network, service and domain data for any IP address, AS or domain, by API or as databases you download.

[<picture><source media="(prefers-color-scheme: dark)" srcset="https://s3.internetdata.io/internetdata-public/brand/logo-dark.svg"><img src="https://s3.internetdata.io/internetdata-public/brand/logo.svg" alt="InternetData" height="40"/></picture>](https://internetdata.io/?utm_source=readme&utm_medium=referral&utm_campaign=dsh-plugin)

## License

This project is licensed under the [MIT License](LICENSE).
