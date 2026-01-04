import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
        return NextResponse.json(
            { error: "Champs manquants" },
            { status: 400 }
        );
    }

    // Ici, on pourrait :
    // - envoyer un email
    // - sauvegarder en base
    // - appeler un service externe

    console.log("Nouveau message :", {
        name,
        email,
        message,
    });

    return NextResponse.json({ success: true });
}
