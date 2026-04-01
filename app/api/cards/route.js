import { getUserCards, createCard } from "../../lib";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }
    
    const cards = await getUserCards(session.user.id);
    return NextResponse.json({ success: true, cards });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }
    
    const { cardType } = await request.json();
    const card = await createCard(session.user.id, cardType);
    
    return NextResponse.json({ success: true, card });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}