// server-side helpers for the api routes
import { NextResponse } from 'next/server';

// people type persian/arabic digits on their phones, turn them into normal ones
export const toEn = (s) =>
  String(s ?? '')
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

export const isPhone = (s) => /^09\d{9}$/.test(s);
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// 6 random chars is enough, collisions are basically impossible at this size
export const makeCode = () => 'N' + Math.random().toString(36).slice(2, 8).toUpperCase();

export const fail = (message, status = 400) => NextResponse.json({ error: message }, { status });
export const ok = (data = {}) => NextResponse.json({ ok: true, ...data });
