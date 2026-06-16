import { NextResponse } from "next/server";
import bcrypt from "bcrypt"
import {queryRows , query} from "@/lib/db"
import { registerSchema } from "@/lib/validations/auth";
import { RowDataPacket } from "mysql2";
import { createToken, generateToken } from "@/lib/jwt";


interface User extends RowDataPacket {
    id: number;
    email: string;
    username: string;
    pass: string;
}

export async function POST(request: Request) {

    // ── Step 1: Parse the request body ──────────────────────
    const body = await request.json();

    // ── Step 2: Validate with Zod ────────────────────────────
    const result = registerSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json(
            { errors: result.error.flatten().fieldErrors },
            { status: 400 }
        );
    }

    // ✅ From here, data is fully validated & typed
    const { username, email, password } = result.data;
    // Note: confirmPassword not needed anymore, only used for validation

    // ── Step 3: Check if email already exists ────────────────
    const existingEmail = await queryRows<User[]>(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    if (existingEmail.length > 0) {
        return NextResponse.json(
            { errors: { email: ["Email already registered"] } },
            { status: 409 }          // 409 = Conflict
        );
    }

    // ── Step 4: Check if username already exists ─────────────
    const existingUsername = await queryRows<User[]>(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    if (existingUsername.length > 0) {
        return NextResponse.json(
            { errors: { username: ["Username already taken"] } },
            { status: 409 }
        );
    }

    // ── Step 5: Hash the password ────────────────────────────
    const hashedPassword = await bcrypt.hash(password, 12);
    //                                              ↑
    //                                    Salt rounds (10-12 is standard)

    // ── Step 6: Insert user into DB ──────────────────────────
    const user = await query(
        "INSERT INTO users (username, email, pass) VALUES (?, ?, ?)",
        [username, email, hashedPassword]
    );

    const token = createToken(
    {
        id:user.insertId,
        email,
        username,
    }
    )

    // ── Step 7: Return success ───────────────────────────────
    const response = NextResponse.json(
        { message: "User registered successfully" },
        { status: 201 }          // 201 = Created
    )


    response.cookies.set("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict",
        maxAge:7*24*60*60, // 7 days in seconds
        path:"/"
    });

    return response;
}