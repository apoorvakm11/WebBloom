import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate inputs
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Email HTML (your existing code – reused)
    const emailHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #a855f7;">New Contact Form Submission</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message}</p>
        </div>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
        <p style="color: #666; font-size: 12px;">
          This message was sent from your WebBloom contact form.
        </p>
      </div>
    `

    // ✅ SEND EMAIL
    await resend.emails.send({
      from: "WebBloom <onboarding@resend.dev>", 
      to: ["apoorvakm2004@gmail.com"],              
      subject: `New Contact Message from ${name}`,
      html: emailHTML,
    })

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully",
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("[Contact Form Error]", error)
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    )
  }
}



// import { type NextRequest, NextResponse } from "next/server"

// export async function POST(request: NextRequest) {
//   try {
//     const { name, email, message } = await request.json()

//     // Validate inputs
//     if (!name || !email || !message) {
//       return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
//     }

//     // Create email HTML
//     const emailHTML = `
//       <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
//         <h2 style="color: #a855f7;">New Contact Form Submission</h2>
//         <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
//           <p><strong>Name:</strong> ${name}</p>
//           <p><strong>Email:</strong> ${email}</p>
//           <p><strong>Message:</strong></p>
//           <p style="white-space: pre-wrap;">${message}</p>
//         </div>
//         <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
//         <p style="color: #666; font-size: 12px;">This message was sent from your WebBloom contact form.</p>
//       </div>
//     `
//     console.log("[Contact Form] New submission:", { name, email, message })

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Thank you for your message. We'll get back to you soon!",
//       },
//       { status: 200 },
//     )
//   } catch (error) {
//     console.error("[Contact Form Error]", error)
//     return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
//   }
// }
