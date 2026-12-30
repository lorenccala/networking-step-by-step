# Networking step by step

Networking fundamentals are key to cybersecurity: you can only protect a network you understand. This animated course refreshes them step by step, in plain language.

**Open the course:** https://lorenccala.github.io/networking-step-by-step/

The course opens on a map: one line through all 20 topics, with layers to switch on (Addresses, Devices, Conversation, Protection) and lines between topics that belong together.

Each lesson has a short explanation with an everyday comparison, a step-by-step animation, a hands-on exercise, a note on why the topic matters for security, and a quick quiz. It works on computers, tablets and phones.

The course is in English and Albanian (shqip). It opens in the language of the visitor's browser, and the EN | SQ button switches at any time. Technical terms stay in English in both.

## Lessons

| | Lesson | Status |
|---|---|---|
| 1 | OSI model | Ready |
| 2 | Packets | Ready |
| 3 | IP addresses | Ready |
| 4 | Router | Ready |
| 5 | DNS | Ready |
| 6 | Ports | Ready |
| 7 | NAT | Ready |
| 8 | Subnetting | Ready |
| 9 | DHCP | Ready |
| 10 | MAC addresses | Ready |
| 11 | ARP | Ready |
| 12 | Switch | Ready |
| 13 | TCP | Ready |
| 14 | UDP | Ready |
| 15 | HTTP and HTTPS | Ready |
| 16 | TLS | Ready |
| 17 | Firewalls | Ready |
| 18 | VPN | Ready |
| 19 | Proxies | Ready |
| 20 | Load balancers | Ready |

After lesson 20, a final challenge brings all topics together: put the journey in order, find the problem, and recognise an attack.

## Open it

Or download the repository and open `index.html` in a browser. There is nothing to install or build. The fonts load from Google Fonts, so the page looks best online.

## Files

- `index.html`: the text of all lessons
- `site.css`: the design
- `common.js`: icons, step player, quiz and lesson order
- `map.js`: the home page map
- One script per lesson: `osi.js`, `packets.js`, `ip.js`, `router.js`, `dns.js`, `ports.js`, `nat.js`, `subnet.js`, `dhcp.js`, `mac.js`, `arp.js`, `switch.js`, `tcp.js`, `udp.js`, `http.js`, `tls.js`, `firewall.js`, `vpn.js`, `proxy.js`, `balance.js`
- `final.js`: the final challenge at the end of the map
- `lang.js`: the language switch
- `sq.js`: the Albanian texts, each one next to its English text

To add a lesson, write its section in `index.html` and its script, then give it an id in the `PATH` list in `common.js`. After changing an English text, change its line in `sq.js` too, or the Albanian version shows it in English.

After changing a script or the styles, run `python3 stamp.py`. It puts a new version number behind the file names in `index.html`, so browsers do not keep using old copies.

## Credit

With thanks to AlgoMaster, whose [networking video](https://www.youtube.com/watch?v=qUHyCjOo8Z8) inspired this course. The choice and order of the 20 topics, and some of the examples, come from there.

The texts, drawings, animations, exercises and security notes were made for this course, and nothing from the video itself is included. This is an independent project: AlgoMaster was not involved in it, has not reviewed it and is not responsible for its content. Any mistakes are ours.

© 2026 Lorenc Çala
