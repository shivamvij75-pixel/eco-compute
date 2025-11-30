// Global in-memory store
// Note: This resets on server restart (or lambda cold start)

declare global {
    var devices: Record<string, any>;
    var tasks: any[];
}

const globalStore = globalThis as unknown as {
    devices: Record<string, any>;
    tasks: any[];
};

if (!globalStore.devices) {
    globalStore.devices = {};
}

if (!globalStore.tasks) {
    globalStore.tasks = [];
}

export const devices = globalStore.devices;
export const tasks = globalStore.tasks;
