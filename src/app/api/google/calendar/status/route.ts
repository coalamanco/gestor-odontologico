import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
function disabled() { return NextResponse.json({ error: "Integração Google Agenda desativada." }, { status: 410 }); }
export const GET = disabled;
export const POST = disabled;
