import type { School } from '@/types';

// ── Update this subject and body to match your campaign message ───────────────

export const EMAIL_SUBJECT = "Support Michigan's Public School Academy Students";

const BCC = 'grassroots@charterschools.org';

function buildGreeting(school: School): string {
  const senVacant = !school.senator.name || school.senator.name === 'Vacant';
  const repVacant = !school.representative.name || school.representative.name === 'Vacant';

  if (!senVacant && !repVacant) {
    return `Dear Senator ${school.senator.name} and Representative ${school.representative.name},`;
  }
  if (!senVacant) return `Dear Senator ${school.senator.name},`;
  if (!repVacant) return `Dear Representative ${school.representative.name},`;
  return 'Dear Legislators,';
}

export function buildEmailBody(school: School, name: string, location: string): string {
  const displayName = name.trim() || '___________';
  const displayLocation = location.trim() || '[City, ZIP Code]';

  return `${buildGreeting(school)}

My name is ${displayName}, and I am a member of the ${school.schoolName} school community.

I am writing to ask for your support of Michigan's public school academies. Public school academies serve students across our state and deserve equitable funding and strong legislative support.

[Add your personal message here]

Thank you for your time and your dedication to Michigan's students.

Sincerely,
${displayName}
${displayLocation}`;
}

export function buildMailtoLink(school: School, name: string, location: string): string {
  const emails = [school.senator.email, school.representative.email].filter(Boolean);
  const to = emails.join(',');
  const subject = encodeURIComponent(EMAIL_SUBJECT);
  const body = encodeURIComponent(buildEmailBody(school, name, location));
  return `mailto:${to}?bcc=${BCC}&subject=${subject}&body=${body}`;
}
