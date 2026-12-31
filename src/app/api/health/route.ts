import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const mongoConfigured = Boolean(process.env.MONGODB_URI);
  const adminConfigured = Boolean(process.env.ADMIN_PASSCODE);

  if (!mongoConfigured) {
    return NextResponse.json(
      {
        status: "degraded",
        database: "not_configured",
        adminConfigured,
      },
      { status: 503 }
    );
  }

  try {
    await connectToDatabase();
    return NextResponse.json({
      status: "ok",
      database: "connected",
      adminConfigured,
    });
  } catch (error) {
    console.error("Health check DB error:", error);
    return NextResponse.json(
      {
        status: "error",
        database: "disconnected",
        adminConfigured,
      },
      { status: 503 }
    );
  }
}
