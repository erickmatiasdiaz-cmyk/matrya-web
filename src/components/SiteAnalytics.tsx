"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

function removeQueryAndFragment(event: BeforeSendEvent): BeforeSendEvent {
  const url = new URL(event.url, window.location.origin);
  return { ...event, url: `${url.origin}${url.pathname}` };
}

export default function SiteAnalytics() {
  return <Analytics beforeSend={removeQueryAndFragment} />;
}
