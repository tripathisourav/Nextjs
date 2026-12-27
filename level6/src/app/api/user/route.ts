import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest){
return NextResponse.json({
    name:"sorv",
    age:24
})
}