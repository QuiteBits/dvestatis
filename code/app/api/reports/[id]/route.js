import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { deleteReport } from "@/lib/repository";

export async function DELETE(request) {
  try {
    const session = await getSession();

    if (!session?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const id = body.id;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing report ID" },
        { status: 400 }
      );
    }

    const removed = await deleteReport(session.id, id);

    if (!removed) {
      return NextResponse.json(
        { success: false, error: "Report not found or access denied" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting report:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete report" },
      { status: 500 }
    );
  }
}
