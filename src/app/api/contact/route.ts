import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { ContactSubmission } from "@/lib/models/ContactSubmission";
import {
  contactSubmissionSchema,
  ENQUIRY_TYPES,
  SUBMISSION_STATUSES,
} from "@/lib/validation/contact";
import { isAdminConfigured, isAuthenticatedAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function generateReferenceCode(): string {
  const token = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `TBB-${token}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Silently accept honeypot-triggered spam submissions without persisting
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json(
      {
        id: "ok",
        referenceCode: generateReferenceCode(),
        createdAt: new Date().toISOString(),
        message: "Thank you for getting in touch with The Big Bowl.",
      },
      { status: 201 }
    );
  }

  try {
    await connectToDatabase();

    const submission = await ContactSubmission.create({
      referenceCode: generateReferenceCode(),
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || undefined,
      enquiryType: parsed.data.enquiryType,
      partySize: parsed.data.partySize,
      preferredDate: parsed.data.preferredDate || undefined,
      message: parsed.data.message,
      status: "new",
    });

    return NextResponse.json(
      {
        id: String(submission._id),
        referenceCode: submission.referenceCode,
        createdAt: submission.createdAt.toISOString(),
        enquiryType: submission.enquiryType,
        message: "Thanks for reaching out — we've received your enquiry.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    const isMissingUri =
      error instanceof Error && error.message.includes("MONGODB_URI");
    return NextResponse.json(
      {
        error: isMissingUri
          ? "Database is not configured yet. Please set MONGODB_URI on the server."
          : "We couldn't save your message right now. Please try again in a moment.",
      },
      { status: isMissingUri ? 503 : 500 }
    );
  }
}

export async function GET(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "ADMIN_PASSCODE is not configured on the server." },
      { status: 503 }
    );
  }

  const authorized = await isAuthenticatedAdmin(request);
  if (!authorized) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await connectToDatabase();

    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status");
    const typeParam = searchParams.get("type");
    const search = searchParams.get("q")?.trim();

    const filter: Record<string, unknown> = {};
    if (
      statusParam &&
      SUBMISSION_STATUSES.includes(
        statusParam as (typeof SUBMISSION_STATUSES)[number]
      )
    ) {
      filter.status = statusParam;
    }
    if (
      typeParam &&
      ENQUIRY_TYPES.includes(typeParam as (typeof ENQUIRY_TYPES)[number])
    ) {
      filter.enquiryType = typeParam;
    }
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { name: regex },
        { email: regex },
        { referenceCode: regex },
        { message: regex },
      ];
    }

    const [submissions, total, newCount, readCount, repliedCount] =
      await Promise.all([
        ContactSubmission.find(filter)
          .sort({ createdAt: -1 })
          .limit(200)
          .lean(),
        ContactSubmission.countDocuments(),
        ContactSubmission.countDocuments({ status: "new" }),
        ContactSubmission.countDocuments({ status: "read" }),
        ContactSubmission.countDocuments({ status: "replied" }),
      ]);

    const serialized = submissions.map((item) => ({
      id: String(item._id),
      referenceCode: item.referenceCode,
      name: item.name,
      email: item.email,
      phone: item.phone ?? "",
      enquiryType: item.enquiryType,
      partySize: item.partySize ?? null,
      preferredDate: item.preferredDate ?? "",
      message: item.message,
      status: item.status,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
    }));

    return NextResponse.json({
      submissions: serialized,
      counts: {
        total,
        new: newCount,
        read: readCount,
        replied: repliedCount,
      },
    });
  } catch (error) {
    console.error("Failed to fetch contact submissions:", error);
    return NextResponse.json(
      { error: "Failed to load enquiries from the database." },
      { status: 500 }
    );
  }
}
