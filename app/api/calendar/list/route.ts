import { NextResponse } from "next/server";
import { calendar, CALENDAR_ID } from "../config";

export async function GET() {
  try {
    const res = await calendar.events.list({
      calendarId: CALENDAR_ID,
      timeMin: new Date().toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: "startTime",
    });

    return NextResponse.json({
      events:
        res.data.items?.map((e) => ({
          id: e.id,
          summary: e.summary,
          description: e.description,
          start: e.start?.dateTime,
          end: e.end?.dateTime,
          attendees: e.attendees,
          link: e.htmlLink,
        })) || [],
    });
  } catch (error: unknown) {
    let message = "Unknown error";
    let responseData: unknown = undefined;
    if (error instanceof Error) {
      message = error.message;
    } else if (typeof error === "object" && error !== null) {
      responseData = (error as { response?: { data?: unknown } }).response
        ?.data;
      message =
        (error as { message?: string }).message ?? JSON.stringify(error);
    } else {
      message = String(error);
    }
    console.error("List Events Error:", responseData ?? message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
