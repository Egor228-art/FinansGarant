import { getUserTransactions, createTransaction, getUserAccounts } from "../../lib";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }
    
    const transactions = await getUserTransactions(session.user.id);
    return NextResponse.json({ success: true, transactions });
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
    
    const { toAccountNumber, amount, description } = await request.json();
    const accounts = await getUserAccounts(session.user.id);
    const fromAccountId = accounts[0]?.id;
    
    if (!fromAccountId) {
      return NextResponse.json({ error: "Счет не найден" }, { status: 400 });
    }
    
    const transaction = await createTransaction(fromAccountId, toAccountNumber, amount, description);
    
    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}