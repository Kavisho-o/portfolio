export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false });
  }

  const { token } = req.body;

  if (!token || !process.env.RECAPTCHA_SECRET_KEY) {
    return res.status(400).json({ success: false });
  }

  try {
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: token,
        }),
      }
    );

    const data = await response.json();

    return res.status(200).json({
      success: data.success === true,
    });
  } catch {
    return res.status(500).json({ success: false });
  }
}