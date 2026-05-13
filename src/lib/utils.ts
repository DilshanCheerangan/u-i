import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cleanIndianPhoneNumber(phone: string | number): string {
  const strPhone = String(phone).replace(/\D/g, "");
  if (strPhone.startsWith("91") && strPhone.length > 10) {
    return strPhone.slice(2);
  }
  return strPhone;
}

export function isValidIndianPhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone);
}

export function generateWhatsAppLink(phone: string, text: string): string {
  // Ensure the country code is present for Indian numbers if not explicitly typed
  const formattedPhone = phone.length === 10 ? `91${phone}` : phone;
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
}

export function parseTemplate(template: string, name: string, number: string): string {
  return template
    .replace(/\{\{name\}\}/gi, name)
    .replace(/\{\{number\}\}/gi, number);
}

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
