import * as XLSX from "xlsx";
import { cleanIndianPhoneNumber, isValidIndianPhone } from "./utils";

export interface ContactRow {
  id: string;
  originalName: string;
  originalNumber: string;
  cleanedNumber: string;
  isValid: boolean;
  isDuplicate: boolean;
}

export async function parseExcelOrCsv(file: File): Promise<ContactRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        const json: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (json.length === 0) {
          resolve([]);
          return;
        }

        // Find columns for Name and Number (case insensitive)
        const headerRow = json[0];
        let nameIndex = -1;
        let numberIndex = -1;

        for (let i = 0; i < headerRow.length; i++) {
          const colName = String(headerRow[i]).toLowerCase().trim();
          if (colName.includes("name")) nameIndex = i;
          if (colName.includes("number") || colName.includes("phone") || colName.includes("contact")) numberIndex = i;
        }

        if (nameIndex === -1 || numberIndex === -1) {
          reject(new Error("Could not find 'Name' or 'Number' columns."));
          return;
        }

        const contacts: ContactRow[] = [];
        const seenNumbers = new Set<string>();

        // Start from row 1 (skipping header)
        for (let i = 1; i < json.length; i++) {
          const row = json[i];
          if (!row || row.length === 0) continue;

          const rawName = String(row[nameIndex] || "").trim();
          const rawNumber = String(row[numberIndex] || "").trim();

          if (!rawName && !rawNumber) continue;

          const cleanedNumber = cleanIndianPhoneNumber(rawNumber);
          const isValid = isValidIndianPhone(cleanedNumber);
          const isDuplicate = seenNumbers.has(cleanedNumber);

          if (cleanedNumber) {
            seenNumbers.add(cleanedNumber);
          }

          contacts.push({
            id: crypto.randomUUID(),
            originalName: rawName,
            originalNumber: rawNumber,
            cleanedNumber,
            isValid,
            isDuplicate,
          });
        }

        resolve(contacts);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

export function exportToCsv(contacts: ContactRow[]) {
  const ws = XLSX.utils.json_to_sheet(
    contacts.map((c) => ({
      Name: c.originalName,
      Number: c.cleanedNumber,
      Status: c.isValid && !c.isDuplicate ? "Valid" : c.isDuplicate ? "Duplicate" : "Invalid",
    }))
  );
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Contacts");
  XLSX.writeFile(wb, "cleaned_contacts.csv");
}
