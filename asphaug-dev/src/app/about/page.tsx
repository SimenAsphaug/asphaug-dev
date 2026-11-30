import type { Metadata } from 'next'
import PageTitle from '../components/PageTitle'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Simen Asphaug.',
}

export default function AboutPage() {
  return (
    <>
        <section>
          <PageTitle>About me</PageTitle>
          <p className="mt-10 max-w-3xl text-xl leading-relaxed sm:text-2xl">
            I&apos;m a Senior Cloud Architect based in Sørumsand, passionate
            about secure systems, cloud architecture, and building tech that
            just works.
          </p>
        </section>

        <section className="mt-12 grid gap-x-8 border-t border-ink pt-8 lg:grid-cols-12">
          <div className="max-w-[68ch] space-y-6 text-lg leading-relaxed lg:col-span-9 lg:col-start-4">
            <p>
            With over 8 years of experience, I&apos;ve worked across public
            sector, defense, and tech startups - currently solving cloud and
            infrastructure challenges at Sopra Steria. My career began in the
            Norwegian Armed Forces, where I focused on operational IT and secure
            communications.
          </p>
            <p>
            I specialize in scalable system design, AWS, DevOps practices,
            backend and (some) frontend development. Whether it&apos;s
            greenfield projects or modernizing legacy platforms, I focus on
            building reliable, secure, and maintainable systems.
          </p>
            <p>
            My background also includes work with radio communication systems,
            secure networking, and mission-critical deployments, from on-prem in
            a desert to the cloud.
          </p>
            <p>
            When I&apos;m not working, I&apos;m busy tinkering on quirky side
            projects, leveling up in games, and tearing down the highway on my
            motorcycle. All powered by Red Bull, snus, and a dash of delightful
            chaos.
          </p>
          </div>
        </section>
    </>
  );
}
