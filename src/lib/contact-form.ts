export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type SubmitResult = { ok: true } | { ok: false; message: string };

async function submitViaWeb3Forms(
  accessKey: string,
  values: ContactFormValues
): Promise<SubmitResult> {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: values.name,
      email: values.email,
      message: values.message,
      subject: `Portfolio message from ${values.name}`,
    }),
  });

  const data = (await response.json()) as { success?: boolean; message?: string };

  if (response.ok && data.success) {
    return { ok: true };
  }

  return {
    ok: false,
    message: data.message ?? "Unable to send your message. Please try again or email me directly.",
  };
}

async function submitViaFormSubmit(
  toEmail: string,
  values: ContactFormValues
): Promise<SubmitResult> {
  const endpoint =
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ??
    `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: values.name,
      email: values.email,
      message: values.message,
      _subject: `Portfolio message from ${values.name}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  if (!response.ok) {
    return {
      ok: false,
      message: "Something went wrong. Please try again or email me directly.",
    };
  }

  const data = (await response.json()) as { success?: string; message?: string };

  if (data.success === "true") {
    return { ok: true };
  }

  const message =
    data.message ?? "Unable to send your message. Please try again or email me directly.";

  if (message.toLowerCase().includes("activation")) {
    return {
      ok: false,
      message:
        "Almost ready — check your inbox for a FormSubmit activation email, click the link, then send again.",
    };
  }

  return { ok: false, message };
}

export async function submitContactForm(
  toEmail: string,
  values: ContactFormValues
): Promise<SubmitResult> {
  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (web3Key) {
    return submitViaWeb3Forms(web3Key, values);
  }

  return submitViaFormSubmit(toEmail, values);
}
