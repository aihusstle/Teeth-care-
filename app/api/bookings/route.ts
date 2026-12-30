export const runtime = 'edge';

import { NextRequest, NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isSafeWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return null;

    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return null;
    }

    // Block private IPv4 ranges and link-local metadata endpoints
    const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (ipv4) {
      const a = Number(ipv4[1]);
      const b = Number(ipv4[2]);
      if (
        a === 10 ||
        a === 127 ||
        a === 0 ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168)
      ) {
        return null;
      }
    }

    return parsed;
  } catch {
    return null;
  }
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot check: silently ignore automated spam submissions
  if (cleanString(body.website, 200)) {
    return NextResponse.json({ ok: true, saved: false, webhookConfigured: false });
  }

  const name = cleanString(body.name, 120);
  const phone = cleanString(body.phone, 40);
  const email = cleanString(body.email, 160);
  const service = cleanString(body.service, 160);
  const doctor = cleanString(body.doctor, 120);
  const date = cleanString(body.date, 30);
  const timeSlot = cleanString(body.timeSlot, 80);
  const notes = cleanString(body.notes, 1000);
  const lang = body.lang === 'ar' ? 'ar' : 'en';

  if (!name || !phone || !email) {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email address' }, { status: 400 });
  }

  const rawWebhookUrl = (process.env.BOOKING_WEBHOOK_URL || '').trim();
  if (!rawWebhookUrl) {
    return NextResponse.json({ ok: true, saved: false, webhookConfigured: false });
  }

  const webhookUrl = isSafeWebhookUrl(rawWebhookUrl);
  if (!webhookUrl) {
    return NextResponse.json({ ok: true, saved: false, webhookConfigured: false });
  }

  const payload = {
    submittedAt: new Date().toISOString(),
    source: 'SmileAura Website',
    lang,
    name,
    phone,
    email,
    service,
    doctor,
    preferredDate: date,
    preferredTime: timeSlot,
    notes,
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(webhookUrl.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain, */*',
      },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal,
    });

    return NextResponse.json({
      ok: true,
      saved: response.ok,
      webhookConfigured: true,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      saved: false,
      webhookConfigured: true,
    });
  } finally {
    clearTimeout(timeout);
  }
}
