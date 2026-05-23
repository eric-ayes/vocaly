import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Email inválido" }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "No configurado" }, { status: 503 });
  }

  const { error } = await supabase
    .from("waitlist")
    .insert([{ email: email.toLowerCase().trim() }]);

  // Duplicate email — treat as success so we don't leak info
  if (error?.code === "23505") {
    return NextResponse.json({ ok: true });
  }

  if (error) {
    console.error("Supabase error:", error.message);
    return NextResponse.json({ error: "Error al guardar" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
