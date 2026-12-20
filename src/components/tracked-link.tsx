"use client"
import type { AnchorHTMLAttributes } from "react"
import { track } from "@/lib/analytics"

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: string
  params?: Record<string, string | number | boolean | undefined>
}

/** A plain <a> that sends a GA4 event when clicked (WhatsApp, discovery call, live-site visits). */
export function TrackedLink({ event, params, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, { link_url: rest.href, ...params })
        onClick?.(e)
      }}
    />
  )
}
