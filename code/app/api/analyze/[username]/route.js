import { analyzeGitHubProfile } from "@/lib/analyze";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { insertReport } from "@/lib/repository";

export const maxDuration = 120;

export async function GET(request, { params }) {
  try {
    const { username } = await params;
    const data = await analyzeGitHubProfile(username);

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("DEVSTATIS analysis error:", error);

    const message = error.message || "Failed to analyze GitHub profile.";
    const status = message.includes("not found")
      ? 404
      : message.includes("Invalid GitHub username")
        ? 400
        : 500;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status }
    );
  }
}

export async function POST(request, { params }) {
  try {
    const { username } = await params;
    const session = await getSession();

    const data = await analyzeGitHubProfile(username);

    if (session?.id) {
      const result = await insertReport({
        user: session.id,
        login: username,
        profile: data.profile,
        statistics: data.statistics,
        score: data.score,
        breakdown: data.breakdown,
        scoringMethod: data.scoringMethod,
        coverage: data.coverage,
        aiAvailable: data.aiAvailable,
        insights: data.insights,
        repositories: data.repositories,
        generatedAt: new Date().toISOString(),
      });

      if (!result.ok) {
        return NextResponse.json(
          { success: false, error: "Report already exists for this user." },
          { status: 409 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("DEVSTATIS analysis error:", error);

    const message = error.message || "Failed to analyze GitHub profile.";
    const status = message.includes("not found")
      ? 404
      : message.includes("Invalid GitHub username")
        ? 400
        : 500;

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status }
    );
  }
}
