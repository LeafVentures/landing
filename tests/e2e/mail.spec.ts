import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { sendeMail } from "@/shared/mail";
import { marke } from "@/shared/marke";
import { mailAn } from "./postfach";

test("Mails landen im Test-Postfach statt beim Empfänger", async ({ request }) => {
  const an = `test-${randomUUID()}@example.com`;
  await sendeMail({ an, betreff: "[TEST] Grundgerüst", text: "Grüße aus dem Test" });

  const mail = await mailAn(request, an);
  expect(mail.Subject).toBe("[TEST] Grundgerüst");
  expect(mail.Text.trim()).toBe("Grüße aus dem Test");
  expect(mail.From).toEqual({ Name: marke.name, Address: marke.kontakt });
});
