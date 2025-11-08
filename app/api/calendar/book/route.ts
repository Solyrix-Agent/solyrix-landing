import { NextRequest, NextResponse } from "next/server";
import { calendar, CALENDAR_ID } from "../config";

export async function POST(request: NextRequest) {
  try {
    const { summary, description, start, end, timeZone, attendees } = await request.json();

    if (!summary || !start || !end || !timeZone) {
      return NextResponse.json(
        { error: "Missing required fields: summary, start, end, timeZone" },
        { status: 400 }
      );
    }

    const existing = await calendar.events.list({
      calendarId: CALENDAR_ID,
      timeMin: start,
      timeMax: end,
      singleEvents: true,
      orderBy: "startTime",
    });

    const duplicate = existing.data.items?.find(
      (e) =>
        e.start?.dateTime === start &&
        e.end?.dateTime === end &&
        e.summary === summary
    );

    if (duplicate) {
      return NextResponse.json(
        { message: "Event already exists", event: duplicate },
        { status: 200 }
      );
    }

    const event = {
      summary,
      description: description || "Appointment booked via API",
      start: { dateTime: start, timeZone },
      end: { dateTime: end, timeZone },
      attendees: attendees || [],
    };

    const res = await calendar.events.insert({
      calendarId: CALENDAR_ID,
      requestBody: event,
      sendUpdates: "all",
    });

    return NextResponse.json({ message: "Event created", event: res.data }, { status: 201 });
  } catch (error: unknown) {
    type ErrorWithResponse = { response?: { data?: unknown } };
    const errResponse = (error as ErrorWithResponse).response?.data;
    const errMessage = error instanceof Error ? error.message : String(error);
    console.error("Book Event Error:", errResponse ?? errMessage);
    return NextResponse.json({ error: errMessage }, { status: 500 });
  }
}