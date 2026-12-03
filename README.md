# Reachy Remote

Phone remote for a Reachy Mini Wireless running the Reachy Voice app: start and stop conversations,
volume, expressions and dances, head and body sliders, persona and voice, Wi-Fi.

**Open** <https://marlonka.github.io/reachy-remote/> in Chrome on Android and choose *Add to Home screen*.
Connect over Bluetooth and enter the robot's 5-character code.

This repository only hosts the page, because Web Bluetooth needs HTTPS. It contains no keys or passwords:
Wi-Fi passwords and the OpenAI key are encrypted on the phone for the robot (X25519, HKDF-SHA256,
AES-256-GCM). The robot only accepts a phone that proves it knows the robot code, and locks for a minute
after 5 wrong tries.

The files are published from the app's source; changes made here are overwritten.
