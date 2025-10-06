import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

// GET /api/products → listar productos
export async function GET() {
  const { data, error } = await supabase
    .from("products")
    .select("id, name, stock, price, min_stock");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// POST /api/products → crear producto
export async function POST(req: Request) {
  const body = await req.json();

  const { data, error } = await supabase
    .from("products")
    .insert([body])
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data[0]);
}
