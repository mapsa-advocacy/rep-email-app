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

function buildBody(
  greeting: string,
  schoolName: string,
  name: string,
  location: string,
  story?: string
): string {
  const displayName = name.trim() || '___________';
  const displayLocation = location.trim() || '[City, ZIP Code]';
  const storySection = story?.trim() || '[Add your personal message here]';

  return `${greeting}

My name is ${displayName}, and I am a member of the ${schoolName} school community.

${storySection}

I urge you to support Michigan's charter public schools. My story is a reflection of the students served across the state, and our schools deserve equitable funding, and legislative support.

Thank you for your time and your dedication to Michigan's students.

Sincerely,
${displayName}
${displayLocation}`;
}

export function buildEmailBody(
  school: School,
  name: string,
  location: string,
  story?: string
): string {
  return buildBody(buildGreeting(school), school.schoolName, name, location, story);
}

export function buildMailtoLink(
  school: School,
  name: string,
  location: string,
  story?: string
): string {
  const emails = [school.senator.email, school.representative.email].filter(Boolean);
  const to = emails.join(',');
  const subject = encodeURIComponent(EMAIL_SUBJECT);
  const body = encodeURIComponent(buildEmailBody(school, name, location, story));
  return `mailto:${to}?bcc=${BCC}&subject=${subject}&body=${body}`;
}

export function buildSingleMailtoLink(
  repEmail: string,
  repName: string,
  chamber: 'Senator' | 'Representative',
  school: School,
  name: string,
  location: string,
  story?: string
): string {
  const greeting = `Dear ${chamber} ${repName},`;
  const subject = encodeURIComponent(EMAIL_SUBJECT);
  const body = encodeURIComponent(buildBody(greeting, school.schoolName, name, location, story));
  return `mailto:${repEmail}?bcc=${BCC}&subject=${subject}&body=${body}`;
}
