function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function clean(value: unknown) {
  return String(value ?? "").trim();
}

function esc(value: unknown) {
  return clean(value).replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[c] || c;
  });
}

export async function onRequestPost(context: any) {
  const { request, env } = context;

  try {
    if (!env.RESEND_API_KEY) {
      return json({ error: "Email service is not configured." }, 500);
    }

    const form = await request.json();

    const name = clean(form.name);
    const organization = clean(form.organization);
    const email = clean(form.email);
    const phone = clean(form.phone);
    const projectType = clean(form.projectType);
    const timeline = clean(form.timeline);
    const message = clean(form.message);

    if (!name || !organization || !email || !phone || !projectType || !timeline || !message) {
      return json({ error: "Please complete all required fields." }, 400);
    }

    if (!email.includes("@")) {
      return json({ error: "Please enter a valid email." }, 400);
    }

    if (message.length < 10) {
      return json({ error: "Please provide a brief project description." }, 400);
    }

    const submittedAt =
      new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }) + " CT";

    const subject = "New Blackline project inquiry - " + organization;

    const text = [
      "New website contact form submission",
      "",
      "Name: " + name,
      "Organization: " + organization,
      "Email: " + email,
      "Phone: " + phone,
      "Project Type: " + projectType,
      "Timeline: " + timeline,
      "Submitted: " + submittedAt,
      "",
      "Message:",
      message,
    ].join("\n");

    const html = [
      "<h2>New website contact form submission</h2>",
      "<p><strong>Name:</strong> " + esc(name) + "</p>",
      "<p><strong>Organization:</strong> " + esc(organization) + "</p>",
      "<p><strong>Email:</strong> " + esc(email) + "</p>",
      "<p><strong>Phone:</strong> " + esc(phone) + "</p>",
      "<p><strong>Project Type:</strong> " + esc(projectType) + "</p>",
      "<p><strong>Timeline:</strong> " + esc(timeline) + "</p>",
      "<p><strong>Submitted:</strong> " + esc(submittedAt) + "</p>",
      "<hr>",
      "<p><strong>Message:</strong></p>",
      "<p>" + esc(message).replace(/\n/g, "<br>") + "</p>",
    ].join("");

    const resendResp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Blackline Development Group <contact@send.blacklinedevgroup.com>",
        to: ["estimating@blacklinedevgroup.com"],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    const resendData = await resendResp.json().catch(() => ({}));

    if (!resendResp.ok) {
      console.error("Resend send failed", resendData);
      return json({ error: "Email service failed to send.", details: resendData }, 502);
    }

    return json({ success: true, id: resendData.id });
  } catch (err) {
    console.error("Contact form error", err);
    return json({ error: "Could not send your message." }, 500);
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      Allow: "POST, OPTIONS",
    },
  });
}
