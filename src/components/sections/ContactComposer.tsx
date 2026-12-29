"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Mail, MessageSquare, Tag, User } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import type { ContactSubject } from "@/types";
import { contactSubjects } from "@/data/constants";

interface ContactComposerProps {
  /** Destination email (Ricardo's inbox). */
  email: string;
}

/**
 * Contact composer used when email delivery (Resend) is not configured.
 *
 * Instead of a server-backed form that can't send, the visitor writes their
 * message here and it opens in their email app with the text pre-filled: Gmail's
 * web composer on desktop, the `mailto:` handler on touch devices. Nothing is
 * submitted to the server, so it always works.
 */
export const ContactComposer = ({ email }: ContactComposerProps) => {
  const t = useTranslations("contact");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState<ContactSubject>("project");
  const [message, setMessage] = useState("");

  const ready = message.trim().length > 0;

  const subjectLabel = t(`form.subjects.${subject}`);
  const signature = name.trim() ? `\n\n${name.trim()}` : "";
  const emailSubject = `[ricardotapia.dev] ${subjectLabel}${name.trim() ? `: ${name.trim()}` : ""}`;
  const emailBody = `${message.trim()}${signature}`;

  const openEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ready) return;
    const su = encodeURIComponent(emailSubject);
    const body = encodeURIComponent(emailBody);
    // Touch devices get the native mail app; desktop opens Gmail's web composer.
    const isTouch = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
    const href = isTouch
      ? `mailto:${email}?subject=${su}&body=${body}`
      : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${su}&body=${body}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={openEmail} className="space-y-5">
      <p className="text-foreground-muted text-sm">{t("composer.note")}</p>

      <div>
        <Label htmlFor="name">
          <User className="mr-1.5 inline h-3.5 w-3.5" />
          {t("form.name")}
        </Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("form.placeholders.name")}
        />
      </div>

      <div>
        <Label htmlFor="subject">
          <Tag className="mr-1.5 inline h-3.5 w-3.5" />
          {t("form.subject")}
        </Label>
        <Select
          id="subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value as ContactSubject)}
        >
          {contactSubjects.map((s) => (
            <option key={s} value={s}>
              {t(`form.subjects.${s}`)}
            </option>
          ))}
        </Select>
      </div>

      <div>
        <Label htmlFor="message">
          <MessageSquare className="mr-1.5 inline h-3.5 w-3.5" />
          {t("form.message")}
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t("form.placeholders.message")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={!ready}>
          <Mail className="h-4 w-4" />
          {t("composer.emailBtn")}
        </Button>
      </div>
    </form>
  );
};
