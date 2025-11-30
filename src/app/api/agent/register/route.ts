import { NextResponse } from "next/server";
import { devices } from "@/lib/store";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { deviceKey } = body;

        if (!deviceKey) {
            return NextResponse.json({ error: "Missing deviceKey" }, { status: 400 });
        }

        devices[deviceKey] = {
            ...body,
            lastSeen: Date.now(),
            status: "idle",
        };

        console.log("🖥️ Registered:", deviceKey);
        return NextResponse.json({ status: "registered" });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
