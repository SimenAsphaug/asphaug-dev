import Image from 'next/image'
import type { Certificate } from '../lib/getCertificates'

export default function Certificates({ certificates }: { certificates: Certificate[] }) {
  const featured = certificates.filter((cert) => cert.featured)
  const others = certificates.filter((cert) => !cert.featured)

  return (
    <>
      {featured.length > 0 && (
        <ul className="mb-8 grid gap-6 sm:grid-cols-2">
          {featured.map((cert) => (
            <li key={cert.href}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5"
              >
                <Image
                  src={cert.src}
                  alt=""
                  width={120}
                  height={120}
                  className="size-28 shrink-0 object-contain"
                  unoptimized
                />
                <span className="font-mono font-bold leading-snug transition-colors group-hover:text-accent">
                  {cert.alt}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      <ul className="grid grid-cols-3 gap-x-6 gap-y-5 border-t border-rule pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((cert) => (
          <li key={cert.href}>
            <a
              href={cert.href}
              title={cert.alt}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 sm:flex-row"
            >
              <Image
                src={cert.src}
                alt=""
                width={72}
                height={72}
                className="size-[72px] shrink-0 object-contain"
                unoptimized
              />
              <span className="sr-only text-sm leading-snug transition-colors group-hover:text-accent sm:not-sr-only">
                {cert.alt}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
