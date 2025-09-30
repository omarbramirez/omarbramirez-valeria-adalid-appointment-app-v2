// import { google } from "googleapis";

// export async function GET() {
//   const { OAuth2 } = google.auth;
//   return Response.json({ text: "THIS IS WHY" });
// }

// app/api/submit-form/route.js
import { NextResponse } from 'next/server';

export async function POST(request) {
  const data = await request.json(); // Or await request.formData() for form data
  const { name, email } = data;
  console.log(data)
  // Perform server-side logic
  console.log(`Received form submission: Name - ${name}, Email - ${email}`);

  // Send a success response
  return NextResponse.json({ message: 'Form submitted successfully!' }, { status: 200 });
}