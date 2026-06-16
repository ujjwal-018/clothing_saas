import { NextResponse } from "next/server";
import bcrypt from "bcrypt"
import {queryRows} from "@/lib/db"
import { RowDataPacket } from "mysql2";
import { loginSchema } from "@/lib/validations/auth";
import { createToken } from "@/lib/jwt";


interface User extends RowDataPacket {               
    email: string;
    username:string;
    pass: string;
}

export async function POST(request:Request){
    const body = await request.json();

    const result = loginSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json(
            { errors: result.error.flatten().fieldErrors },
            { status: 400 }
        );
    }

    const { email, password } = result.data;

    const users = await queryRows<User[]>("SELECT * FROM users WHERE email = ?", 
        [email]);

    if (users.length === 0) {                        
        return NextResponse.json(
            { message: "User not found" }, 
            { status: 404 }
        );
    }
    const user = users[0];

    const isPasswordValid = await bcrypt.compare(password,user.pass);

    if(!isPasswordValid){
        return NextResponse.json({message:"Invalid password"}, {status:401});
    }

    const token = await createToken(
        {
            id:user.id,
            email:user.email,
            username:user.username,
            role:user.role,
        }
    )


    const response = NextResponse.json({message:"Login successfully"},{status:200});

    response.cookies.set("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict",
        maxAge:7*24*60*60, // 7 days in seconds
        path:"/"
    });

    return response;
}