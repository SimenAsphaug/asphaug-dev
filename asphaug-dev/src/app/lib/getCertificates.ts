import fallbackCertificates from "../jsons/certificates.json";

const CREDLY_USER = "simen-asphaug";

// Credly gives AWS micro-credentials the same "Certification" category as full
// certifications, so the badge name is the only reliable way to tell them apart.
const CERTIFICATION_NAME = /\bcertified\b/i;

// Badges to show even though their name doesn't match, by Credly template id.
const ALWAYS_INCLUDE = new Set([
  "9a316ab0-cd5b-432c-a1f4-8e832ab64e1a", // Well-Architected Proficient
  "355318aa-29a0-43fe-8296-b647405f5cff", // AWS Partner: Forward Deployed Engineer (FDE) - Validated
]);

export interface Certificate {
  src: string;
  alt: string;
  href: string;
  featured: boolean;
}

interface CredlyBadge {
  id: string;
  state: string;
  expires_at_date: string | null;
  badge_template: {
    id: string;
    name: string;
    image_url: string;
    level: string | null;
  };
}

interface CredlyResponse {
  data: CredlyBadge[];
  metadata: { total_pages: number };
}

async function fetchPage(page: number): Promise<CredlyResponse> {
  const res = await fetch(
    `https://www.credly.com/users/${CREDLY_USER}/badges.json?page=${page}`,
    {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(15_000),
      next: { revalidate: 3600 },
    }
  );
  if (!res.ok) throw new Error(`Credly responded with ${res.status}`);
  return res.json();
}

async function fetchCertificates(): Promise<Certificate[]> {
  const first = await fetchPage(1);
  const badges = [...first.data];
  for (let page = 2; page <= first.metadata.total_pages; page++) {
    badges.push(...(await fetchPage(page)).data);
  }

  const today = new Date().toISOString().slice(0, 10);
  // Order is kept as returned by Credly.
  const certificates = badges
    .filter(
      (badge) =>
        badge.state === "accepted" &&
        (CERTIFICATION_NAME.test(badge.badge_template.name) ||
          ALWAYS_INCLUDE.has(badge.badge_template.id)) &&
        (!badge.expires_at_date || badge.expires_at_date >= today)
    )
    .map((badge) => ({
      // 2x the rendered size, for high-density screens.
      src: badge.badge_template.image_url.replace(
        "images.credly.com/images/",
        "images.credly.com/size/220x220/images/"
      ),
      alt: badge.badge_template.name,
      href: `https://www.credly.com/badges/${badge.id}`,
      featured: badge.badge_template.level === "Advanced",
    }));

  if (certificates.length === 0) {
    throw new Error("Credly returned no matching certificates");
  }
  return certificates;
}

/**
 * Runs at build time. If Credly is unavailable, the committed snapshot is used
 * so the site can still be deployed. With CREDLY_STRICT=true (scheduled
 * refreshes) the build fails instead, leaving the live site untouched.
 */
export async function getCertificates(): Promise<Certificate[]> {
  try {
    return await fetchCertificates();
  } catch (error) {
    if (process.env.CREDLY_STRICT === "true") throw error;
    console.warn("Could not load Credly certificates, using snapshot:", error);
    return fallbackCertificates;
  }
}
