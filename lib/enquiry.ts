/** Shared by the form (client) and the /api/enquire handler (server). */
export type Enquiry = {
  name: string;
  phone: string; // digits only, without the +91
  message?: string;
  project: string;
  source?: string; // page the enquiry came from
  company?: string; // honeypot, must stay empty
};

export type EnquiryErrors = Partial<Record<"name" | "phone" | "message" | "project", string>>;

export const normalisePhone = (raw: string) => {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
};

export function validateEnquiry(e: Partial<Enquiry>): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = (e.name ?? "").trim();
  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";
  const phone = normalisePhone(e.phone ?? "");
  if (!phone) errors.phone = "Please add a phone number so we can call you back.";
  else if (!/^[6-9]\d{9}$/.test(phone)) errors.phone = "Please enter a 10-digit mobile number.";
  if ((e.message ?? "").length > 1500) errors.message = "Please keep your message under 1,500 characters.";
  if (!(e.project ?? "").trim()) errors.project = "Please choose a home.";
  return errors;
}

export const GENERAL_ENQUIRY = "General enquiry";
export const UPCOMING_ENQUIRY = "Upcoming homes (register interest)";
