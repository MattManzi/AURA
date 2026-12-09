# Music

Select local audio files or add direct HTTP(S) audio URLs. Use native audio controls for play, pause, volume and seeking. Select the next track and press play. Files are not uploaded. URLs are fetched by the browser; codec support, HTTPS mixed-content restrictions and network access apply. Queue is session-only and resets on module unmount. No music is bundled.

Audio plays on the device running the browser, not the physical server. For speakers attached to Proxmox, a future authenticated audio endpoint (e.g. MPD on a Linux guest with USB audio passthrough) is required. Test actual device and permissions before enabling it. Avoid privileged containers and direct host audio access. Server output is not implemented.
