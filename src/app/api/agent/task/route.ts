import { NextResponse } from "next/server";
import { devices, tasks } from "@/lib/store";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { deviceKey } = body;

        if (!deviceKey || !devices[deviceKey]) {
            return NextResponse.json({ error: "Device not registered" }, { status: 401 });
        }

        // Find a pending task
        const taskIndex = tasks.findIndex((t) => t.status === "pending");

        if (taskIndex === -1) {
            return NextResponse.json({ message: "No tasks available" });
        }

        // Assign task
        tasks[taskIndex].status = "assigned";
        tasks[taskIndex].assignedTo = deviceKey;
        tasks[taskIndex].assignedAt = Date.now();

        // Update device status
        devices[deviceKey].status = "working";

        console.log(`📤 Assigned ${tasks[taskIndex].taskId} to ${deviceKey}`);

        return NextResponse.json(tasks[taskIndex]);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
