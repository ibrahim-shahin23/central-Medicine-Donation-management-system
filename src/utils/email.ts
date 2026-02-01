import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export default async function sendEmail(donorId: number, reasons: string) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: "donor@example.com",
    subject: "Medicine Donation Rejection",
    text: `Your donation was rejected. Reasons: ${reasons}`,
  });
}
