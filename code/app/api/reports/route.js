import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { insertReport, listReports } from "@/lib/repository";

export async function GET() {
  try {
    const session = await getSession();

    if (!session?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const reports = await listReports(session.id);

    return NextResponse.json({ success: true, reports });
  } catch (error) {
    console.error("Error fetching reports:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const session = await getSession();

    if (!session?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthenticated" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const reportData = body?.reportData;

    if (!reportData?.profile) {
      return NextResponse.json(
        { success: false, error: "Missing report data" },
        { status: 400 }
      );
    }

    const login = reportData.login || reportData.profile.username;

    if (!login) {
      return NextResponse.json(
        { success: false, error: "Missing report username" },
        { status: 400 }
      );
    }

    const result = await insertReport({
      user: session.id,
      login,
      profile: reportData.profile,
      statistics: reportData.statistics,
      score: reportData.score,
      breakdown: reportData.breakdown,
      scoringMethod: reportData.scoringMethod,
      coverage: reportData.coverage,
      aiAvailable: reportData.aiAvailable,
      insights: reportData.insights,
      repositories: reportData.repositories,
      generatedAt: new Date().toISOString(),
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: "Report already exists for this user." },
        { status: 409 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error saving report:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save report" },
      { status: 500 }
    );
  }
}
