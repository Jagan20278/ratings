export async function sendSMS(phone, message) {
  if (process.env.DEV_SMS === "true") {
    console.log(`[DEV_SMS] to ${phone}: ${message}`);
    return true;
  }
  // Integrate a real SMS provider here (e.g., Twilio)
  // await twilioClient.messages.create({ to: phone, from: TWILIO_FROM, body: message });
  console.warn("DEV_SMS is false and no provider configured. OTP not actually sent.");
  return true;
}
