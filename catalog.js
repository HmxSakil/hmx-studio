// HMX Studio Official Store Catalog
// Single source of truth for every app released by HMX Studio.
// To launch a new app, append another object to `apps` with a unique `id`.
// It automatically appears in the top App Dock, the Storefront Directory,
// the searchable Store Launcher, and opens on its own `?app=<id>` page.
window.HMX_CATALOG = {
  brand: {
    name: "HMX Studio",
    shortName: "HMX",
    tagline: "Official store for HmxTube and upcoming Android and desktop apps by HMX.",
    footerNote:
      "HMX Studio — Official App Store. HmxTube is an independent YouTube client and is not affiliated with YouTube or Google.",
  },
  categories: ["All", "Media & Video"],
  apps: [
    {
      id: "tube",
      name: "HmxTube",
      category: "Media & Video",
      accent: "#E12639",
      status: "Available now",
      badge: "Flagship",
      featured: true,
      icon: "./assets/hmx-tube.png",
      version: "5.0",
      build: "10204",
      updated: "Android 7.0+ · Windows 10/11",
      headline: "Watch without interruptions.",
      pitch:
        "An independent, ad-free YouTube client crafted for Android — now featuring HmxTube V5 with YouTube-style creator profile cards in Search, Subscriptions-style Follow creator filtering, permanent Gmail-synced Watch & Shorts history, direct external YouTube video & channel deep links, country-aligned adaptive recommendations, renewed Shorts & app icons, and a premium Liquid Glass download experience.",
      primaryPlatform: "Android",
      platforms: [
        {
          id: "android",
          name: "Android",
          badge: "v5.0 · Build 10204",
          format: "APK",
          size: "11.5 MB",
          requirement: "Android 7.0 or newer",
          url: "https://github.com/HmxSakil/hmx-studio/releases/download/v5.0/HmxTube-v5.0-Android.apk",
          notes:
            "Version 5.0 (Build 10204) for Android 7.0+. Adds YouTube-style Creator Profile cards in Search, Subscriptions-style Follow strip filtering, buttery horizontal Library History scrolling, permanent Watch & Shorts History cloud sync with Gmail, bulletproof channel loading, direct YouTube video/Shorts/channel link playback, dynamic country-aligned recommendations, renewed premium Shorts & vector icons, and an upgraded Liquid Glass download sheet.",
        },
        {
          id: "windows",
          name: "Windows",
          badge: "Desktop",
          format: "EXE",
          size: "1.1 MB",
          requirement: "Windows 10 or 11",
          url: "https://github.com/HmxSakil/hmx-studio/releases/download/v1.0/HmxTube-v1.0-Windows.exe",
          notes:
            "Version 1.0 for Windows 10 and 11 with ad-free playback, voice search, and direct downloads.",
        },
      ],
      heroClips: [
        {
          id: "feed",
          label: "Home feed",
          caption: "True AMOLED black home feed with crisp cards, voice search, and instant tab navigation",
          poster: "./assets/feed.webp",
          clip: "./assets/feed.mp4",
          alt: "HmxTube Android home feed on pure black OLED display",
        },
        {
          id: "shorts",
          label: "Shorts",
          caption: "Fluid vertical Shorts scrolling with live like and comment counts, Follow, and draggable seekbar",
          poster: "./assets/shorts.webp",
          clip: "./assets/shorts.mp4",
          alt: "HmxTube Android Shorts scrolling between vertical clips",
        },
        {
          id: "mini",
          label: "Mini player",
          caption: "Swipe any playing online video down into a floating corner mini player while you keep browsing",
          poster: "./assets/mini.webp",
          clip: "./assets/mini.mp4",
          alt: "HmxTube Android floating mini player running an active online video over Home",
        },
        {
          id: "save",
          label: "Downloads",
          caption: "Choose up to 1080p MP4 or 320 kbps MP3 and watch live download progress straight to your folder",
          poster: "./assets/save-live.webp",
          clip: "./assets/save.mp4",
          alt: "HmxTube Android live download progress ring saving media",
        },
        {
          id: "follow",
          label: "Follow",
          caption: "Dedicated Follow feed with a horizontal creator strip, latest uploads, and per-channel alerts",
          poster: "./assets/follow.webp",
          clip: "./assets/follow.mp4",
          alt: "HmxTube Android Follow tab with followed creators and recent uploads",
        },
      ],
      storeThumbs: ["./assets/feed.webp", "./assets/shorts.webp", "./assets/follow.webp"],
      capabilities: {
        lead: {
          tag: "AdShield Engine",
          title: "Zero pre-roll, mid-roll, or post-roll breaks",
          text:
            "Ad scheduling payloads are pruned before playback starts, so even 24-minute videos play straight through without freezing or flashing. Reopening a partially watched video resumes directly at your saved timestamp.",
          image: "./assets/watch.webp",
          alt: "HmxTube Android watch player with playback controls and channel actions",
          screenIndex: 6,
        },
        tall: {
          tag: "Online Mini Player",
          title: "Dock any live stream and keep browsing",
          text:
            "Flick down on an active online video to shrink it into a resizable, draggable corner mini player over your Home feed — zero rebuffering, instant expand back to watch.",
          image: "./assets/mini.webp",
          alt: "Active online video docked in HmxTube Android floating mini player",
          screenIndex: 2,
        },
        row: [
          {
            tag: "Scrolling Shorts",
            title: "Fluid Shorts with scrubbable seekbar",
            text:
              "Swipe cleanly between vertical Shorts with previous clips preloaded in memory, live like and comment counts, and separate Shorts history.",
            image: "./assets/shorts.webp",
            alt: "HmxTube Android vertical Shorts player",
            screenIndex: 1,
          },
          {
            tag: "Live Downloads",
            title: "1080p MP4 and 320 kbps MP3 to your folder",
            text:
              "Pick your own Android folder once, track downloads with a floating circular progress ring, and play saved files offline inside HmxTube.",
            image: "./assets/save.webp",
            alt: "HmxTube Android MP4 and MP3 download quality selector",
            screenIndex: 3,
          },
          {
            tag: "Follow & Alerts",
            title: "Your creators in one focused tab",
            text:
              "Browse followed creators across a horizontal strip, jump straight into their Shorts or videos, and set All, Personalised, or None per channel.",
            image: "./assets/follow.webp",
            alt: "HmxTube Android Follow tab showing followed channels",
            screenIndex: 5,
          },
        ],
      },
      walkthrough: [
        {
          title: "Pure OLED Home feed",
          summary:
            "True black surfaces built for comfortable night viewing, with instant search, voice search, and one-tap Shorts access.",
          image: "./assets/feed.webp",
          clip: "./assets/feed.mp4",
          alt: "HmxTube Android Home feed",
        },
        {
          title: "Continuous scrolling Shorts",
          summary:
            "Swipe up smoothly from one Short to the next with a draggable seekbar, live interaction counts, and isolated Shorts watch history.",
          image: "./assets/shorts.webp",
          clip: "./assets/shorts.mp4",
          alt: "HmxTube Android scrolling Shorts",
        },
        {
          title: "Online video mini player",
          summary:
            "Pull down any active online stream into a floating, resizable mini player right over the Home feed without interrupting playback.",
          image: "./assets/mini.webp",
          clip: "./assets/mini.mp4",
          alt: "HmxTube Android online video in floating mini player",
        },
        {
          title: "Live download engine",
          summary:
            "Select 360p to 1080p MP4 or MP3 audio and watch real-time download progress in a compact floating pill before playing offline.",
          image: "./assets/save-live.webp",
          clip: "./assets/save.mp4",
          alt: "HmxTube Android live download progress",
        },
        {
          title: "Follow feed & quiet alerts",
          summary:
            "Keep up with every channel you follow in a clean horizontal creator strip with customizable per-channel upload alerts.",
          image: "./assets/follow.webp",
          clip: "./assets/follow.mp4",
          alt: "HmxTube Android Follow tab UI",
        },
      ],
      gallery: [
        {
          title: "Home feed",
          image: "./assets/feed.webp",
          clip: "./assets/feed.mp4",
          alt: "HmxTube Android Home feed",
          text: "True black AMOLED home feed with clean cards, voice search, and quick tab switching.",
        },
        {
          title: "Scrolling Shorts",
          image: "./assets/shorts.webp",
          clip: "./assets/shorts.mp4",
          alt: "HmxTube Android Shorts scrolling live",
          text: "Swipe smoothly between vertical Shorts with live counts and a scrubbable seekbar.",
        },
        {
          title: "Online mini player",
          image: "./assets/mini.webp",
          clip: "./assets/mini.mp4",
          alt: "Active online video docked in HmxTube floating mini player",
          text: "Dock any active online stream into a draggable corner mini player over your feed.",
        },
        {
          title: "Live download progress",
          image: "./assets/save-live.webp",
          clip: "./assets/save.mp4",
          alt: "HmxTube Android live download progress pill",
          text: "Watch real-time download progress in a sleek floating ring with one-tap cancel.",
        },
        {
          title: "Download quality picker",
          image: "./assets/save.webp",
          alt: "HmxTube Android MP4 and MP3 quality selector",
          text: "Choose 1080p, 720p, 480p, 360p MP4 video or 320 kbps MP3 audio straight to your folder.",
        },
        {
          title: "Follow tab",
          image: "./assets/follow.webp",
          clip: "./assets/follow.mp4",
          alt: "HmxTube Android Follow tab showing creators and uploads",
          text: "Scroll your followed creators horizontally and browse their latest uploads and Shorts.",
        },
        {
          title: "Watch player",
          image: "./assets/watch.webp",
          alt: "HmxTube Android ad-free watch player",
          text: "Zero-ad watch player with swipeable comments, Follow controls, and instant resume.",
        },
        {
          title: "Channel alerts",
          image: "./assets/alerts.webp",
          alt: "HmxTube Android per-channel notification sheet",
          text: "Choose All, Personalised, or None per creator directly from the bell icon.",
        },
        {
          title: "Privacy & settings",
          image: "./assets/listening.webp",
          alt: "HmxTube Android Settings screen showing privacy defaults",
          text: "Crash reports and usage statistics are off by default, with full control over permissions.",
        },
      ],
      privacy: {
        badge: "100% Safe & Private",
        title: "Built safe from the ground up.",
        summary:
          "Every HMX Studio app is verified safe, completely ad-free, and built around your privacy. On Android, crash reports and usage statistics are off by default — verifiable directly inside Settings.",
        vaultImage: "./assets/security-vault.webp",
        settingsImage: "./assets/listening.webp",
        points: [
          {
            label: "100% Safe releases",
            value: "Verified by HMX Studio",
            detail:
              "Official downloads straight from HMX Studio with zero bundled bloatware or third-party modifications.",
          },
          {
            label: "Zero ads & ad trackers",
            value: "Ad-free by design",
            detail:
              "Ads and tracking scripts are blocked before playback starts, keeping your viewing private and uninterrupted.",
          },
          {
            label: "Telemetry off by default",
            value: "Crash & stats: Off",
            detail:
              "Both crash reports and usage statistics default to Off in Settings > Data — no silent analytics required.",
          },
          {
            label: "Real-time Google sync",
            value: "Cross-device optional",
            detail:
              "Use HmxTube anonymously, or sign in with your Gmail on Android to sync Watch History, Liked Videos, Shorts History, Liked Shorts, Following, and Watch Later seamlessly across devices.",
          },
          {
            label: "Local-first downloads",
            value: "Your folder only",
            detail:
              "Saved MP4 and MP3 files live strictly in the Android folder you choose — nothing is uploaded anywhere.",
          },
        ],
      },
      faq: [
        [
          "Is HmxTube 100% safe and free to use?",
          "Yes. HmxTube is completely free, ad-free, and verified safe by HMX Studio. Crash reports and usage statistics are turned off by default in Android Settings.",
        ],
        [
          "Which devices are supported?",
          "HmxTube runs on Android 7.0 and newer, as well as Windows 10 and 11. Click Download to choose Android or Windows.",
        ],
        [
          "Do I have to sign in with Google?",
          "No. You can browse, watch, follow channels, and save offline files without signing in. Google sign-in on Android is strictly optional for backing up your Watch History, Likes, Following list, and Watch Later.",
        ],
        [
          "How does the online floating mini player work?",
          "While watching any online video, swipe down smoothly on the player. It shrinks into a floating, resizable mini player right over your feed so you can keep browsing without interruption.",
        ],
        [
          "How do offline MP4 and MP3 downloads work?",
          "Tap Download under any video, pick a resolution (360p to 1080p MP4) or MP3 audio, and watch the live progress ring complete. Files save directly to your chosen folder for offline playback inside HmxTube.",
        ],
        [
          "Will HMX Studio host more apps in the future?",
          "Yes. HMX Studio is the official home for every app released by HMX. New Android and desktop apps appear here automatically as they launch.",
        ],
        [
          "How do I get notified when a creator uploads?",
          "Tap Follow on any channel, then tap the bell beside it to choose All, Personalised, or None per channel and enable Android notifications.",
        ],
      ],
    },
  ],
};
