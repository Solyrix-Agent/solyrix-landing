import { NextRequest, NextResponse } from "next/server";
import { calendar, CALENDAR_ID } from "../config";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const timeMin = searchParams.get("timeMin");
  const timeMax = searchParams.get("timeMax");

  if (!timeMin || !timeMax) {
    return NextResponse.json(
      { error: "Missing timeMin or timeMax" },
      { status: 400 }
    );
  }

  try {
    const res = await calendar.freebusy.query({
      requestBody: {
        timeMin,
        timeMax,
        timeZone: "UTC",
        items: [{ id: CALENDAR_ID }],
      },
    });

    const busy = res.data.calendars?.[CALENDAR_ID]?.busy || [];
    return NextResponse.json({ busy });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    let responseData: unknown = undefined;
    if (typeof error === "object" && error !== null && "response" in error) {
      responseData = (error as { response?: { data?: unknown } }).response
        ?.data;
    }
    console.error("Free/Busy Error:", responseData ?? message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
