import { NextResponse } from "next/server";
import { devices, tasks } from "@/lib/store";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { deviceKey, taskId, result } = body;

        if (!deviceKey || !devices[deviceKey]) {
            return NextResponse.json({ error: "Device not registered" }, { status: 401 });
        }

        const taskIndex = tasks.findIndex((t) => t.taskId === taskId);

        if (taskIndex !== -1) {
            tasks[taskIndex].status = "completed";
            tasks[taskIndex].result = result; // Duration in ms
            tasks[taskIndex].completedAt = Date.now();
            tasks[taskIndex].duration = result;

            console.log(`✅ Task ${taskId} completed by ${deviceKey} in ${result}ms`);
        }

        // Update device status
        devices[deviceKey].status = "idle";

        return NextResponse.json({ status: "recorded" });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
