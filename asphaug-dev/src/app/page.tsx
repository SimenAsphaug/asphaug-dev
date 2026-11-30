import Image from 'next/image'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
import ExperienceSection from './experience/ExperienceSection'
import socialLinks from './jsons/links.json'
import projects from './projects/projects.json'
import { getCertificates } from './lib/getCertificates'
import { getLatestPosts } from './lib/getPosts'
import Certificates from './components/Certificates'
import Section from './components/Section'
import PostsList from './blog/PostsList'

const iconMap: { [key: string]: React.ReactElement } = {
  FaGithub: <FaGithub aria-hidden />,
  FaLinkedin: <FaLinkedin aria-hidden />,
  FaInstagram: <FaInstagram aria-hidden />,
}

export default async function HomePage() {
  const posts = getLatestPosts(5)
  const certificates = await getCertificates()

  return (
    <>
      <section className="pt-12 sm:pt-20">
        <h1 className="reveal font-mono text-[clamp(4rem,20vw,8.25rem)] font-extrabold leading-[0.92] tracking-[-0.06em]">
          Simen
          <br />
          Asphaug
        </h1>
        <div className="mt-10 grid gap-8 sm:mt-16 sm:grid-cols-12">
          <Image
            src="/me.jpg"
            alt="Portrait of Simen Asphaug"
            width={400}
            height={400}
            className="aspect-square w-40 object-cover sm:col-span-4 sm:w-full lg:col-span-3"
            unoptimized
            priority
          />
          <div className="sm:col-span-8 lg:col-span-7">
            <p className="font-mono font-bold text-accent">
              Senior Partner Chief Cat Owner
            </p>
            <p className="mt-6 text-xl leading-relaxed sm:text-2xl">
              From military-grade systems to cloud-native apps - I build
              infrastructure that performs under pressure, scales with ease, and
              stays secure.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {iconMap[link.icon]}
                    {link.ariaLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section title="Certifications">
        <Certificates certificates={certificates} />
      </Section>

      <Section title="Projects">
        <ul>
          {projects.map((project) => (
            <li
              key={project.title}
              className="border-b border-rule py-6 first:pt-0 last:border-0"
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-5"
              >
                <Image
                  src={project.logo}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 shrink-0 object-contain"
                  unoptimized
                />
                <span>
                  <span className="block font-mono text-xl font-bold tracking-tight transition-colors group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="mt-1 block max-w-2xl leading-relaxed text-muted">
                    {project.description}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Experience">
        <ExperienceSection />
      </Section>

      <Section title="Latest posts">
        <PostsList posts={posts} />
      </Section>
    </>
  )
}
