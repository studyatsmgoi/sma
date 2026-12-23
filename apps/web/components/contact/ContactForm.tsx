"use client"

import { useState, type FormEvent } from "react"
import { PaperPlaneTilt } from "@phosphor-icons/react/dist/icons/PaperPlaneTilt"

import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@workspace/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"

const accessKey = process.env.NEXT_PUBLIC_WEB_3_KEY?.trim()
const fallbackEmail = "sankatmochanacademy780@gmail.com"

type SubmissionStatus = {
  kind: "error" | "info" | "success"
  message: string
}

function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<SubmissionStatus | null>(null)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const message = String(formData.get("message") ?? "").trim()

    if (!name || !email || !message) {
      setStatus({
        kind: "error",
        message: "Please fill in your name, email address, and message.",
      })
      return
    }

    if (!accessKey) {
      const subject = encodeURIComponent(`School enquiry from ${name}`)
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )

      window.location.href = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`
      setStatus({
        kind: "info",
        message: `Your email app should open with your message addressed to ${fallbackEmail}. If it doesn't, email us directly.`,
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `School enquiry from ${name}`,
          from_name: name,
          name,
          email,
          message,
        }),
      })

      const result: unknown = await response.json().catch(() => null)

      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("success" in result) ||
        result.success !== true
      ) {
        setStatus({
          kind: "error",
          message: `We couldn't send your message. Please try again or email ${fallbackEmail}.`,
        })
        return
      }

      form.reset()
      setStatus({
        kind: "success",
        message: "Your message has been sent. The school team will be in touch.",
      })
    } catch {
      setStatus({
        kind: "error",
        message: `We couldn't reach the message service. Please try again or email ${fallbackEmail}.`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="h-full border-border/70 bg-card">
      <CardHeader className="gap-3">
        <h2
          id="contact-form-title"
          className="font-heading text-2xl font-semibold sm:text-3xl"
        >
          Send the school a message
        </h2>
        <CardDescription className="max-w-prose leading-6">
          Share a few details and we&apos;ll direct your enquiry to the right
          team. Please don&apos;t include sensitive student information.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          aria-labelledby="contact-form-title"
          onSubmit={onSubmit}
          className="flex flex-col gap-5"
        >
          <Field className="gap-2">
            <FieldLabel htmlFor="contact-name">
              Your name <span className="text-muted-foreground">(required)</span>
            </FieldLabel>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              maxLength={100}
              required
            />
          </Field>

          <Field className="gap-2">
            <FieldLabel htmlFor="contact-email">
              Email address{" "}
              <span className="text-muted-foreground">(required)</span>
            </FieldLabel>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              maxLength={254}
              required
            />
          </Field>

          <Field className="gap-2">
            <FieldLabel htmlFor="contact-message">
              How can we help?{" "}
              <span className="text-muted-foreground">(required)</span>
            </FieldLabel>
            <Textarea
              id="contact-message"
              name="message"
              placeholder="Tell us what you would like to know"
              className="min-h-36 resize-y"
              maxLength={5000}
              required
            />
            <FieldDescription>
              We&apos;ll use your email address to reply to this enquiry.
            </FieldDescription>
          </Field>

          {status?.kind === "error" ? (
            <FieldError>{status.message}</FieldError>
          ) : status ? (
            <p
              role="status"
              aria-live="polite"
              className={
                status.kind === "success"
                  ? "text-sm text-foreground"
                  : "text-sm text-muted-foreground"
              }
            >
              {status.message}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              {accessKey
                ? "Your message is sent securely through our enquiry service."
                : "Submitting opens your email app so you can send your message directly."}
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="min-h-11 shrink-0 gap-2"
            >
              <PaperPlaneTilt aria-hidden="true" />
              {isSubmitting ? "Sending message..." : "Send message"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default ContactForm
