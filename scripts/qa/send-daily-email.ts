import { readFileSync } from 'node:fs';
import nodemailer from 'nodemailer';
async function main() {
  const html = readFileSync('qa-results/report/email-preview.html', 'utf8');
  if (process.env.REPORT_DRY_RUN === 'true') { console.log('Dry run: qa-results/report/email-preview.html; no email sent.'); return; }
  const required = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'REPORT_FROM', 'REPORT_TO'];
  const missing = required.filter(k => !process.env[k]);
  if (missing.length) throw new Error(`Missing SMTP configuration: ${missing.join(', ')}`);
  const port = Number(process.env.SMTP_PORT);
  if (![465,587].includes(port)) throw new Error('SMTP_PORT must be 465 (TLS) or 587 (STARTTLS).');
  const summary = JSON.parse(readFileSync('qa-results/report/summary.json', 'utf8'));
  const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST, port, secure: port === 465, requireTLS: true, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  await transport.sendMail({ from: process.env.REPORT_FROM, to: process.env.REPORT_TO, subject: `[${summary.state}] Daily Playwright and User Report | FreshRoots Export | ${summary.date} IST | ${summary.passed}/${summary.total}`, html, attachments: [{ filename: 'test-summary.csv', path: 'qa-results/report/test-summary.csv' }] });
  console.log('Daily report sent.');
}
main().catch(e => { console.error('Email failed:', e.message); process.exitCode=1; });
