import { dbConnection } from "@/app/config/dbconnection.config"
import { NextResponse } from "next/server"

dbConnection()

export async function GET(req: Request) {
    try {
        return NextResponse.json({ success: true, message: "Hello, World!" }, { status: 200 })
    } catch (error) {
        console.log(error)
        return NextResponse.json({ success: false, error: "Internal Server error." }, { status: 500 })
    }
}