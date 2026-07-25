import { NextRequest, NextResponse } from "next/server";

// This is a mock backend. In a real deployment this would write to a
// database (Postgres/Supabase/Airtable) or forward to a CRM. It is kept
// in-memory here purely so the assignment's "API integration" and
// "store data via API routes" requirements are demonstrated end to end
// without needing external credentials.
type Lead = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message: string;
  submittedAt: string;
};

const leads: Lead[] = [];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, company, teamSize, message } = body ?? {};

  if (!name || !email || !company) {
    return NextResponse.json(
      { error: "Name, work email, and company are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const lead: Lead = {
    name,
    email,
    company,
    teamSize: teamSize ?? "",
    message: message ?? "",
    submittedAt: new Date().toISOString(),
  };

  leads.push(lead);

  return NextResponse.json({ ok: true, received: lead }, { status: 201 });
}

export async function GET() {
  // Lets you sanity-check submissions during local development at
  // GET /api/lead. Not linked from the UI.
  return NextResponse.json({ count: leads.length, leads });
}
