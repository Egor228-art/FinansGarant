import { getUserAccounts } from "../../lib";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }
    
    const accounts = await getUserAccounts(session.user.id);
    return NextResponse.json({ success: true, accounts });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}