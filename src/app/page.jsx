import Image from 'next/image'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import logoSimloudBlack from '@/images/clients/simloud/simloud-logo-black.svg'
import logoMrp from '@/images/clients/mrp/mrp-logo-white.svg'
import logoSimloud from '@/images/clients/simloud/simloud-logo-white.svg'
import logoAkk from '@/images/clients/akk/akk-logo-white.svg'
import logoSchoolio from '@/images/clients/schoolio/schoolio-logo-white.png'
import logoExpitch from '@/images/clients/expitch/expitch-logo-white.svg'
import logoVirtus from '@/images/clients/virtus/virtus-logo-white.svg'
import imageServices from '@/images/services.webp'
import { loadCaseStudies } from '@/lib/mdx'

const clients = [
  ['MRP', logoMrp],
  ['Simloud', logoSimloud],
  ['Akkermanika', logoAkk],
  ['Schoolio', logoSchoolio],
  ['Expitch', logoExpitch],
  ['Virtus Ventures', logoVirtus],
]

function Clients() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-32 lg:mt-56">
      <Container>
        <FadeIn className="flex items-center gap-x-8">
          <h2 className="text-center font-display text-sm font-semibold tracking-wider text-white sm:text-left">
            Our clients
          </h2>
          <div className="h-px flex-auto bg-neutral-800" />
        </FadeIn>
        <FadeInStagger faster>
          <ul
            role="list"
            className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-6 self-center"
          >
            {clients.map(([client, logo]) => (
              <li key={client}>
                <FadeIn className="content-center items-start">
                  <Image src={logo} alt={client} unoptimized />
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
      </Container>
    </div>
  )
}

function CaseStudies({ caseStudies }) {
  return (
    <>
      <SectionIntro
        eyebrow="Cases"
        title="We transform your most daring concepts into reality."
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        {/* <p>
          We believe technology is the answer to the world’s greatest
          challenges. It’s also the cause, so we find ourselves in bit of a
          catch 22 situation.
        </p> */}
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {caseStudies.map((caseStudy) => (
            <FadeIn key={caseStudy.href} className="flex">
              <article className="group relative flex w-full flex-col p-0 transition">
                  <h3>
                    <Link href={caseStudy.href}>
                      <span className="absolute inset-0 rounded-3xl" />
                      <Image
                        src={caseStudy.image}
                        alt={caseStudy.client}
                        className="h-64 w-fill object-cover sm:h-96 lg:h-80 rounded-2xl"
                        unoptimized
                      />
                    </Link>
                  </h3>
                  <p className="mt-6 flex gap-x-2 text-sm text-neutral-950">
                    <time
                      dateTime={caseStudy.date}
                      className="font-semibold"
                    >
                      {caseStudy.date}
                    </time>
                    <span className="text-neutral-300" aria-hidden="true">
                      /
                    </span>
                    <span>{caseStudy.eyebrow}</span>
                  </p>
                  <p className="mt-6 font-display text-2xl font-semibold text-neutral-950 group-hover:underline">
                    {caseStudy.title}
                  </p>
                  <p className="mt-4 text-base text-neutral-600">
                    {caseStudy.description}
                  </p>
                </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </>
  )
}

function Services() {
  return (
    <>
      <SectionIntro
        eyebrow="Services"
        title="Everything you need to design a successful digital product."
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        {/* <p>
          As long as those opportunities involve giving us money to re-purpose
          old projects — we can come up with an endless number of those.
        </p> */}
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
              <StylizedImage
                src={imageServices}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-[33rem] lg:pl-4">
            <ListItem title="Digital Products">
              We think everyone should enjoy great user experiences, whether it's 
              for work or play. We create awesome products for businesses and startups, 
              and we make design systems that help products get even better."
            </ListItem>
            <ListItem title="Websites">
              Your website is the key way to show your brand to customers. We make
              websites that give users the best experience possible while also meeting business goals.
            </ListItem>
            <ListItem title="Consulting">
              By bringing out the creator in each of us, we believe in an inclusive 
              creative world. We start where others stop, we stand against inequality, 
              question the norm, and get our hands dirty to create positive change.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata = {
  description:
    'We’re a digital product design agency working at the intersection of design and technology.',
}

export default async function Home() {
  let caseStudies = (await loadCaseStudies()).slice(0, 4)

  return (
    <>
      <Container className="mt-24 sm:mt-32 md:mt-56">
        <FadeIn className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight text-neutral-950 [text-wrap:balance] sm:text-7xl">
          7 years designing end-to-end experiences for web and mobile.
          </h1>
          <p className="mt-6 text-xl text-neutral-600">
            Developing sustainable and consistently user-centered 
            digital solutions. Dealing with UX/UI design, conduct 
            user interviews tests, researches and much more.
          </p>
        </FadeIn>
      </Container>

      <Clients />

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{ name: 'Simloud', logo: logoSimloudBlack }}
      >
        They demonstrated a deep understanding of our customer requirements 
        and business needs, grasped the complex functionality of our SaaS 
        portal, and designed an interface that was intuitive, elegant, and easy to use.
      </Testimonial>

      <Services />

      <ContactSection />
    </>
  )
}