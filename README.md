# 💎 StickyChannels for Vencord

<div align="center">

![Vencord](https://img.shields.io/badge/Vencord-Plugin-5865f2?style=for-the-badge&logo=discord&logoColor=white)
![Status](https://img.shields.io/badge/Status-Working-57f287?style=for-the-badge)
![License](https://img.shields.io/badge/License-GPL--3.0-eb459e?style=for-the-badge)

**Mark your important Discord channels so they never disappear when you need them! ✨**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Customization](#-customization)

</div>

---

## ⚠️ Disclaimer

> **This is NOT an official Vencord plugin!**
> This plugin was created as a personal project and is shared for community use.
> Use at your own discretion. I am not responsible for any issues that may arise.

---

## ✨ Features

- 🔖 **Visual Markers** - Mark channels with a beautiful bookmark icon
- 💾 **Persistent Storage** - Your sticky channels are saved across sessions
- 🎨 **Customizable Icons** - Uses Bootstrap Icons (easy to change)
- ⚡ **Fast & Lightweight** - Minimal performance impact
- 🎯 **Context Menu Integration** - Right-click any channel to toggle sticky status

---

## 📦 Installation

### Prerequisites
- [Vencord](https://vencord.dev/) must be installed

### Steps

1. **Navigate to your Vencord directory:**
```
   Vencord/src/userplugins/
```

2. **Copy the plugin file:**
   - Drag and drop `StickyChannels.tsx` into the `userplugins` folder

3. **Restart Discord** or reload Vencord

4. **Enable the plugin:**
   - Open Discord Settings
   - Go to `Vencord` → `Plugins`
   - Find `StickyChannels` and toggle it on

---

## 🎮 Usage

### Marking a Channel as Sticky

1. **Right-click** on any channel
2. Select **"Add to Sticky"** from the context menu
3. A bookmark icon (🔖) will appear next to the channel name

### Removing a Sticky Channel

1. **Right-click** on a sticky channel
2. Select **"Remove from Sticky"**
3. The bookmark icon will be removed

---

## 🎨 Customization

### Changing the Icon

Open `StickyChannels.tsx` and find this line (around line 64):
```typescript
marker.className = 'sticky-channel-marker bi bi-bookmark-fill';
```

**Available Icons:**
```typescript
bi bi-bookmark-fill    // 🔖 Bookmark (default)
bi bi-star-fill        // ⭐ Star
bi bi-heart-fill       // ❤️ Heart
bi bi-pin-fill         // 📌 Pin
bi bi-gem              // 💎 Gem
```

Browse all icons at [Bootstrap Icons](https://icons.getbootstrap.com/)

### Changing the Color

Find this line (around line 66):
```typescript
marker.style.color = '#5865f2'; // Discord blue
```

**Suggested Colors:**
```typescript
'#5865f2'  // Discord Blue
'#faa61a'  // Orange
'#57f287'  // Green
'#ed4245'  // Red
'#eb459e'  // Pink
'#fee75c'  // Gold
```

### Adjusting Icon Size

Find this line (around line 65):
```typescript
marker.style.fontSize = '12px';
```

Change the value to your preferred size (e.g., `'14px'`, `'16px'`)

---

## 🛠️ Technical Details

- **Storage:** Uses Vencord's DataStore API for persistent storage
- **Updates:** Automatically refreshes markers every 2 seconds
- **Icons:** Loaded from Bootstrap Icons CDN
- **Compatibility:** Works with current Discord/Vencord versions

---

## 📝 Code Structure
```
StickyChannels/
├── loadStickChannels()      # Loads saved sticky channels
├── saveStickChannels()      # Saves sticky channels to storage
├── updateChannelMarkers()   # Applies visual markers to channels
└── ChannelContextMenuPatch  # Adds context menu options
```

---

## 🐛 Troubleshooting

### Icons not showing?
- Wait 2-3 seconds after marking a channel
- Try reloading Discord (Ctrl+R)
- Check console (F12) for errors

### Plugin not appearing?
- Make sure the file is in `Vencord/src/userplugins/`
- Restart Discord completely
- Verify Vencord is properly installed

### Markers disappearing?
- The plugin refreshes markers every 2 seconds
- If they don't reappear, check the console for errors

---

## 📄 License
```
GPL-3.0-or-later
Copyright (c) 2024 coma112
```

This plugin is licensed under the GNU General Public License v3.0 or later.

---

## 🙏 Credits

- **Vencord Team** - For the amazing Discord client mod
- **Bootstrap Icons** - For the beautiful icon library
- **Discord** - For the platform we all love

---

<div align="center">

**Made with ❤️ by coma112**

If you found this useful, consider ⭐ starring the repository!

</div>
