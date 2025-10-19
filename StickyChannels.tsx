// @ts-ignore
import definePlugin from "@utils/types";
// @ts-ignore
import { DataStore } from "@api/index";
// @ts-ignore
import { findGroupChildrenByChildId, NavContextMenuPatchCallback } from "@api/ContextMenu";
// @ts-ignore
import { Menu } from "@webpack/common";

const STORING_KEY = "StickyChannels";

interface StickyChannels {
    [channelId: string]: boolean;
}

let stickyChannels: StickyChannels = {};
let styleElement: HTMLStyleElement | null = null;
let observerInterval: any = null;
let bootstrapLoaded = false;

async function loadStickChannels() {
    try {
        stickyChannels = await DataStore.get(STORING_KEY) ?? {};
        console.log("[StickyChannels] Loaded:", stickyChannels);
    } catch (e) {
        console.error("[StickyChannels] Failed to load:", e);
        stickyChannels = {};
    }
}

async function saveStickChannels() {
    try {
        await DataStore.set(STORING_KEY, stickyChannels);
        console.log("[StickyChannels] Saved:", stickyChannels);
        updateChannelMarkers();
    } catch (e) {
        console.error("[StickyChannels] Failed to save:", e);
    }
}

function loadBootstrapIcons() {
    if (bootstrapLoaded) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';
    document.head.appendChild(link);

    bootstrapLoaded = true;
    console.log("[StickyChannels] Bootstrap Icons loaded");
}

function updateChannelMarkers() {
    console.log("[StickyChannels] Updating channel markers...");

    document.querySelectorAll('.sticky-channel-marker').forEach(el => el.remove());

    Object.keys(stickyChannels).forEach(channelId => {
        const selectors = [
            `a[data-list-item-id="channels___${channelId}"]`,
            `a[href*="/channels/${channelId}"]`,
            `li[data-dnd-name*="${channelId}"]`,
            `[class*="channel"][class*="container"] a[href*="${channelId}"]`
        ];

        selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);

            elements.forEach(element => {
                const nameElement = element.querySelector('[class*="name"]');
                if (nameElement && !nameElement.querySelector('.sticky-channel-marker')) {
                    const marker = document.createElement('i');
                    marker.className = 'sticky-channel-marker bi bi-bookmark-fill';
                    marker.style.marginRight = '6px';
                    marker.style.fontSize = '12px';
                    marker.style.color = '#5865f2';
                    nameElement.insertBefore(marker, nameElement.firstChild);
                }
            });
        });
    });
}

const ChannelContextMenuPatch: NavContextMenuPatchCallback = (children: any, props: any) => {
    try {
        const channel = props?.channel;
        if (!channel?.id) {
            return;
        }

        const isMarked = !!stickyChannels[channel.id];

        const group = findGroupChildrenByChildId("mark-channel-read", children)
                   ?? findGroupChildrenByChildId("mark-as-read", children);

        const menuItem = (
            <Menu.MenuItem
                id="sticky-channel-toggle"
                label={isMarked ? "Remove from Sticky" : "Add to Sticky"}
                icon={() => <i className="bi bi-bookmark-fill" style={{ fontSize: '16px' }} />}
                action={async () => {
                    if (isMarked) {
                        delete stickyChannels[channel.id];
                    } else {
                        stickyChannels[channel.id] = true;
                    }
                    await saveStickChannels();
                }}
            />
        );

        if (!group) {
            children.push(<Menu.MenuSeparator />, menuItem);
        } else {
            group.push(menuItem);
        }
    } catch (e) {
        console.error("[StickyChannels] Context menu error:", e);
    }
};

export default definePlugin({
    name: "StickyChannels",
    description: "Mark your channels as important so they won't disappear when you need them ;)",
    authors: [{
        name: "coma112",
        id: 0n
    }],

    async start() {
        console.log("[StickyChannels] Plugin starting...");

        loadBootstrapIcons();

        await loadStickChannels();

        setTimeout(() => {
            updateChannelMarkers();

            observerInterval = setInterval(() => {
                if (Object.keys(stickyChannels).length > 0) {
                    updateChannelMarkers();
                }
            }, 2000);
        }, 2000);
    },

    stop() {
        if (observerInterval) {
            clearInterval(observerInterval);
            observerInterval = null;
        }
        document.querySelectorAll('.sticky-channel-marker').forEach(el => el.remove());
    },

    contextMenus: {
        "channel-context": ChannelContextMenuPatch
    }
});
