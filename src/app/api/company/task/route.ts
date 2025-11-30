import { NextResponse } from "next/server";
import { tasks } from "@/lib/store";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { size } = body;

        const newTask = {
            taskId: `task-${Date.now()}`,
            size: parseInt(size) || 500,
            status: "pending",
            assignedTo: null,
            result: null,
            createdAt: Date.now(),
            completedAt: null,
            duration: null,
        };

        tasks.push(newTask);
        console.log(`🆕 New Task Created: ${newTask.taskId} (Size: ${newTask.size})`);

        return NextResponse.json(newTask);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
