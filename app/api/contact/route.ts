import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(
  process.env.RESEND_API_KEY
)

export async function POST(
  req: Request
) {

try {

const {
name,
email,
phone,
subject,
description
} = await req.json()


if(
!name ||
!email ||
!subject ||
!description
){
return NextResponse.json(
{
success:false,
message:'Missing required fields'
},
{
status:400
}
)
}


await Promise.all([


/* Email to organization */

resend.emails.send({

from:
'Skill Bridge <onboarding@resend.dev>',

to:
process.env.ORG_EMAIL!,

replyTo: email,

subject: subject,

html: `

<div style="
font-family:Arial,sans-serif;
max-width:650px;
padding:25px;
line-height:1.7;
">

<h2 style="
color:#1a3a52;
">
New Inquiry Received
</h2>

<p>
A new inquiry has been submitted through the website.
</p>

<div style="
background:#f8f9fa;
padding:20px;
border-radius:10px;
margin-top:20px;
">

${description}

</div>

<hr style="margin:25px 0"/>

<h3 style="color:#1a3a52">
Contact Details
</h3>

<p>
<b>Name:</b> ${name}
</p>

<p>
<b>Email:</b> ${email}
</p>

<p>
<b>Phone:</b>
${phone || 'Not provided'}
</p>

</div>

`
}),



/* Confirmation email to user */

resend.emails.send({

from:
'Skill Bridge <onboarding@resend.dev>',

to: email,

subject:
`We received your inquiry: ${subject}`,

html: `

<div style="
font-family:Arial,sans-serif;
max-width:650px;
padding:25px;
line-height:1.7;
">

<h2 style="
color:#1a3a52;
">
Thank you for contacting Skill Bridge
</h2>

<p>
Dear ${name},
</p>

<p>
We have successfully received your message and appreciate your interest in Skill Bridge.
</p>

<p>
Our team will review your inquiry and respond as soon as possible.
</p>

<div style="
background:#f8f9fa;
padding:20px;
border-radius:10px;
margin-top:20px;
">

<b>Your Message:</b>

<br/><br/>

${description}

</div>

<hr style="
margin:25px 0
"/>

<h3 style="
color:#1a3a52
">
Submitted Details
</h3>

<p>
<b>Name:</b>
${name}
</p>

<p>
<b>Email:</b>
${email}
</p>

<p>
<b>Phone:</b>
${phone || 'Not provided'}
</p>

<br/>

<p>

Regards,
<br/>
<b>Skill Bridge Team</b>

</p>

</div>

`
})

])


return NextResponse.json({
success:true
})

}

catch(error){

console.log(error)

return NextResponse.json(
{
success:false,
message:'Failed sending emails'
},
{
status:500
}
)

}

}