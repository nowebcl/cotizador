import { NextResponse } from "next/server";

export const revalidate = 21600; // 6 hours cache

export async function GET() {
    try {
        const res = await fetch("https://mindicador.cl/api/dolar", {
            next: { revalidate: 21600 },
        });

        if (!res.ok) throw new Error("Failed to fetch mindicador");

        const data = await res.json();

        if (!data.serie || data.serie.length === 0) {
            throw new Error("Invalid data format from mindicador");
        }

        const latest = data.serie[0];

        return NextResponse.json({
            rateCLPPerUSD: latest.valor,
            date: latest.fecha,
            source: "mindicador",
        });
    } catch (error) {
        console.error("FX Error:", error);
        // Fallback response for the API
        return NextResponse.json(
            { error: "Could not fetch FX rate" },
            { status: 500 }
        );
    }
}
