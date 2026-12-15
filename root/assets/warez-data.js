// The Warez library data.
// Read by the hidden page warez.html (assets/warez.js) and by the Layr DOS tool
// (assets/warez-dos.js). Ten common tool types from the 90s scene, two
// invented packages of each.
// kind: "Appz" is a small single-job app. "Warez" is a heavier package.
// hook: the planned route of the secret in-game download page.
// download: leave empty until that page exists. Set it to the page path (for
// example "./secret-download.html?pkg=atomsmasher") and the detail button opens
// it with AVBVFX.navigate(). Keep every package on the editor/wizard list.
// Nothing here touches a real machine, and every name is invented for the game.

window.AVBV_WAREZ = {
  types: [
    {
      id: "brute", code: "T-01", name: "Brute Forcers & Crackers",
      what: "Guess, test or break a key, serial or lock until it gives.",
    },
    {
      id: "sniff", code: "T-02", name: "IP Sniffers",
      what: "Read the traffic that crosses a local line and put it back in order.",
    },
    {
      id: "reroute", code: "T-03", name: "Network Re-Routers",
      what: "Change the path, pace or volume of a target's traffic.",
    },
    {
      id: "scan", code: "T-04", name: "Port Scanners",
      what: "Walk a host's ports and map the doors it leaves open.",
    },
    {
      id: "wardial", code: "T-05", name: "Wardialers",
      what: "Dial blocks of numbers and listen for modems and carrier tones.",
    },
    {
      id: "keylog", code: "T-06", name: "Keyloggers",
      what: "Record what a target types or pastes, and keep it for later.",
    },
    {
      id: "trapdoor", code: "T-07", name: "Backdoors & Trojans",
      what: "Keep a way into a host after the first visit.",
    },
    {
      id: "crypter", code: "T-08", name: "Crypters & Packers",
      what: "Wrap a package in a new shell and change what a scanner sees.",
    },
    {
      id: "washer", code: "T-09", name: "Log Washers & Trace Cleaners",
      what: "Remove the trail of a job from logs, temp files and history.",
    },
    {
      id: "phreak", code: "T-10", name: "Phreak Boxes & Tone Tools",
      what: "Mimic exchange tones and borrow the telephone network's own signals.",
    },
  ],

  packages: [
    {
      id: "atomsmasher", name: "AtomSmasher", file: "ATOMSMSH.EXE",
      kind: "Warez", type: "brute", size: "186 KB", build: "v2.4 / 1996", footprint: "Loud",
      what: "Brute-force decipher tool. Runs key fragments against a lock until one gives.",
      desc: "AtomSmasher breaks a cipher or key by force rather than finesse. It splits the work into small pieces and runs them in parallel across every spare cycle it can borrow.",
      note: "Fast on a copied key file and loud on a live line. Curators give it a narrow window and a relay to work through.",
      hook: "warez/download/atomsmasher", download: "",
    },
    {
      id: "serialmom", name: "SerialMom", file: "SERIALMM.EXE",
      kind: "Appz", type: "brute", size: "38 KB", build: "v1.7 / 1995", footprint: "Warm",
      what: "Serial tester. Feeds invented serial patterns to a registration check and flags the one it accepts.",
      desc: "SerialMom reads the shape of a serial check and generates test patterns inside that shape. It is slower than AtomSmasher and much quieter.",
      note: "Use it when the lock is a form, not a wall. A finesse entry that still leaves one log line.",
      hook: "warez/download/serialmom", download: "",
    },
    {
      id: "packrat", name: "PackRat", file: "PKTRAT.EXE",
      kind: "Appz", type: "sniff", size: "44 KB", build: "v3.1 / 1994", footprint: "Quiet",
      what: "IP sniffer. Logs every packet, address and header that crosses the line it watches.",
      desc: "PackRat sits on one point of a network and writes down what passes. Headers first, contents second, in a plain text log the desk can read.",
      note: "Needs a tap on the same segment as the target. It sees nothing on a switched line by itself.",
      hook: "warez/download/packrat", download: "",
    },
    {
      id: "etherbleed", name: "EtherBleed", file: "ETHERBLD.EXE",
      kind: "Warez", type: "sniff", size: "212 KB", build: "v2.0 / 1997", footprint: "Loud",
      what: "Session sniffer. Captures full conversations from a shared segment and reassembles them.",
      desc: "EtherBleed records whole sessions, not single packets, then rebuilds the stream into the order the two ends saw it. On an old shared hub it catches nearly everything.",
      note: "On a switched network the network card enters promiscuous mode and the driver writes a warning. Pair it with a tap, not a guess.",
      hook: "warez/download/etherbleed", download: "",
    },
    {
      id: "madhatter", name: "Mad_Hatter", file: "MADHATR.EXE",
      kind: "Appz", type: "reroute", size: "52 KB", build: "v1.9 / 1996", footprint: "Warm",
      what: "Traffic cap. Puts a ceiling on a target's network line and bottlenecks their capability.",
      desc: "Mad_Hatter throttles a target's line at the network layer so every request slows to the cap. The target stays connected and feels a bad connection, not a cut.",
      note: "Curators use it to buy time. A capped operator cannot push a trace or pull a file while the cap holds. Release it and the line springs back.",
      hook: "warez/download/madhatter", download: "",
    },
    {
      id: "ratking", name: "RatKing", file: "RATKING.EXE",
      kind: "Warez", type: "reroute", size: "164 KB", build: "v2.2 / 1998", footprint: "Loud",
      what: "Route twister. Sends a target's packets through a chain of relays so replies come back late and from the wrong way.",
      desc: "RatKing builds a chain of relay nodes and steers a session through the whole tail. Every relay adds delay and a witness that can be read later.",
      note: "Layer it under Mad_Hatter and the target chases a slow line that answers from three places at once.",
      hook: "warez/download/ratking", download: "",
    },
    {
      id: "doorknocker", name: "DoorKnocker", file: "DOORNCK.EXE",
      kind: "Appz", type: "scan", size: "31 KB", build: "v4.0 / 1993", footprint: "Warm",
      what: "Port scanner. Walks a host's ports and reports which doors answer and what they call themselves.",
      desc: "DoorKnocker knocks on each port in turn and records open, closed or silent. A banner grab tells it what service stands behind the open ones.",
      note: "Quick and easy to spot. The Curators run it through a relay, never from the desk.",
      hook: "warez/download/doorknocker", download: "",
    },
    {
      id: "portmantis", name: "PortMantis", file: "PRTMANT.EXE",
      kind: "Warez", type: "scan", size: "88 KB", build: "v1.3 / 1999", footprint: "Quiet",
      what: "Slow port scanner. Probes one port at a time with long pauses so the sweep looks like stray traffic.",
      desc: "PortMantis trades speed for cover. Its randomised pauses spread a scan over minutes, which hides it in the noise of a busy line.",
      note: "When a trace is already out, slow is the only scan that survives. Plan the route before you start it.",
      hook: "warez/download/portmantis", download: "",
    },
    {
      id: "warpig", name: "WarPig", file: "WARPIG.EXE",
      kind: "Appz", type: "wardial", size: "64 KB", build: "v2.8 / 1992", footprint: "Loud",
      what: "Wardialer. Dials a block of numbers in order and marks every modem that answers with a carrier.",
      desc: "WarPig calls every number in a range, listens for the carrier tone and hangs up on voices. The output is a map of live modems.",
      note: "The wake of hang-ups is easy to trace. Curators pair it with a stolen exchange block or a very short range.",
      hook: "warez/download/warpig", download: "",
    },
    {
      id: "deadline", name: "DeadLine", file: "DEADLINE.EXE",
      kind: "Warez", type: "wardial", size: "58 KB", build: "v1.1 / 1995", footprint: "Warm",
      what: "Blind dialer. Dials without stopping for voice and logs only the tones it can decode.",
      desc: "DeadLine skips voice detection and listens only for modem tones, so it moves through a block fast. It loses some lines to false positives.",
      note: "Built for PBX hunting. A dead line in the log is often just a handset someone picked up.",
      hook: "warez/download/deadline", download: "",
    },
    {
      id: "ghostkeys", name: "GhostKeys", file: "GHOSTKEY.EXE",
      kind: "Appz", type: "keylog", size: "27 KB", build: "v2.0 / 1996", footprint: "Quiet",
      what: "Software keylogger. Records keystrokes from a target terminal into a local encrypted buffer.",
      desc: "GhostKeys hooks the keyboard path and writes each keystroke to a small encrypted file. It runs until the host reboots or a sweep finds the hook.",
      note: "One install on the target opens everything typed on that machine. The buffer is the evidence, so collect it and wipe it.",
      hook: "warez/download/ghostkeys", download: "",
    },
    {
      id: "lefthand", name: "LeftHand", file: "LEFTHND.EXE",
      kind: "Warez", type: "keylog", size: "73 KB", build: "v1.4 / 1998", footprint: "Quiet",
      what: "Clipboard watcher. Copies what a target pastes as well as what they type.",
      desc: "LeftHand watches the clipboard and saves every paste with its source window. Password managers and note apps reveal more here than the keyboard ever does.",
      note: "Pair it with GhostKeys. The typed half and the pasted half together are a full account.",
      hook: "warez/download/lefthand", download: "",
    },
    {
      id: "skeletonkey", name: "SkeletonKey", file: "SKELKEY.EXE",
      kind: "Warez", type: "trapdoor", size: "143 KB", build: "v5.2 / 1995", footprint: "Warm",
      what: "Remote backdoor. Leaves a hidden service on a host so the Curator can return without another approach.",
      desc: "SkeletonKey installs a small service that listens for a knock and opens a shell. It survives a reboot and hides from a casual process list.",
      note: "Persistence is the point and the risk. A good sweep finds it. Keep it on one host, keep it quiet, and know when to pull it.",
      hook: "warez/download/skeletonkey", download: "",
    },
    {
      id: "cuckooegg", name: "CuckooEgg", file: "CUCKOO.EXE",
      kind: "Appz", type: "trapdoor", size: "96 KB", build: "v2.6 / 1997", footprint: "Warm",
      what: "Trojan dropper. Hides a backdoor inside a normal-looking utility so the target installs it.",
      desc: "CuckooEgg wraps a backdoor in an ordinary tool and waits for the target to run it. The host does the install, and the backdoor settles in behind it.",
      note: "The oldest trick in the library. Name the wrapper for something the target actually wants.",
      hook: "warez/download/cuckooegg", download: "",
    },
    {
      id: "wraithwrap", name: "WraithWrap", file: "WRTHWRAP.EXE",
      kind: "Appz", type: "crypter", size: "49 KB", build: "v3.3 / 1996", footprint: "Quiet",
      what: "Crypter and packer. Wraps a package in a new shell so a scanner reads it as clean.",
      desc: "WraithWrap encrypts a package and adds a fresh loader stub, which changes the file signature a scanner checks. The inner program is unchanged.",
      note: "Every wrap makes a new signature. Wrap the same file too often and it grows too large and too strange to pass.",
      hook: "warez/download/wraithwrap", download: "",
    },
    {
      id: "polymorphine", name: "Polymorphine", file: "POLYMRPH.EXE",
      kind: "Warez", type: "crypter", size: "121 KB", build: "v1.8 / 1999", footprint: "Warm",
      what: "Mutation engine. Rewrites a package's shell on every save so no two copies match.",
      desc: "Polymorphine changes the outside of a package each time it writes it. Two copies do the same job and share no signature, which defeats a blacklist.",
      note: "A false positive in reverse. Curators use it to move Appz past a checkpoint, not to hide a backdoor forever.",
      hook: "warez/download/polymorphine", download: "",
    },
    {
      id: "asheater", name: "AshEater", file: "ASHEATER.EXE",
      kind: "Warez", type: "washer", size: "84 KB", build: "v2.1 / 1997", footprint: "Warm",
      what: "Log washer. Scrubs a target's access, auth and firewall logs for the window of a job.",
      desc: "AshEater finds entries inside a time block and removes them, then closes the gap in the file. It works fast and leaves a clean-looking hour.",
      note: "A missing hour is easier to spot than a changed line. If the target counts rows or ships logs off-box, the wash fails.",
      hook: "warez/download/asheater", download: "",
    },
    {
      id: "dustdevil", name: "DustDevil", file: "DUSTDEV.EXE",
      kind: "Appz", type: "washer", size: "42 KB", build: "v1.6 / 1998", footprint: "Quiet",
      what: "Trace cleaner. Clears temp files, command history, recent items and prefetch from a host.",
      desc: "DustDevil runs the clean-up pass after a job. It removes what the session left on disk and resets the lists a reviewer looks at first.",
      note: "The quiet half of the exit. A clean host that has just rebooted still looks wrong, so pair it with a normal shutdown.",
      hook: "warez/download/dustdevil", download: "",
    },
    {
      id: "bluecrate", name: "BlueCrate", file: "BLUCRATE.EXE",
      kind: "Appz", type: "phreak", size: "19 KB", build: "v2.3 / 1993", footprint: "Warm",
      what: "Tone-box emulator. Plays the exchange tones a payphone or trunk expects, so the line opens without a coin.",
      desc: "BlueCrate sends the call-setup tones a phone exchange uses to bill and route a call. A sound card and a handset are enough.",
      note: "The exchange notices when the tones do not match its region. Curators keep a tone table for each exchange they work.",
      hook: "warez/download/bluecrate", download: "",
    },
    {
      id: "trunkmonkey", name: "TrunkMonkey", file: "TRNKMNKY.EXE",
      kind: "Warez", type: "phreak", size: "67 KB", build: "v1.5 / 1994", footprint: "Loud",
      what: "Trunk tone tool. Sends routing tones down a long-distance trunk and logs which exchanges still believe them.",
      desc: "TrunkMonkey tests long-distance trunks with the routing tones they were built to trust. The log shows which exchanges answer and which have tightened up.",
      note: "Pairs with BlueCrate. Every exchange has its own dialect, and every test leaves a billing record.",
      hook: "warez/download/trunkmonkey", download: "",
    },
  ],
};
