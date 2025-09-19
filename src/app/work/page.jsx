import Image from 'next/image'
import Link from 'next/link'

import { Blockquote } from '@/components/Blockquote'
import { Border } from '@/components/Border'
import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { PageIntro } from '@/components/PageIntro'
import { Testimonial } from '@/components/Testimonial'
import logoMrp from '@/images/clients/mrp/mrp-logo-white.svg'
import logoSimloud from '@/images/clients/simloud/simloud-logo-white.svg'
import logoSimloudBlack from '@/images/clients/simloud/simloud-logo-black.svg'
import logoAkk from '@/images/clients/akk/akk-logo-white.svg'
import logoSchoolio from '@/images/clients/schoolio/schoolio-logo-white.png'
import logoVirtus from '@/images/clients/virtus/virtus-logo-white.svg'


import { loadCaseStudies } from '@/lib/mdx'

function CaseStudies({ caseStudies }) {
  return (
    <Container className="mt-40">
      <FadeIn>
        <h2 className="font-display text-2xl font-semibold text-neutral-950">
          Case studies
        </h2>
      </FadeIn>
      <div className="mt-10 space-y-20 sm:space-y-24 lg:space-y-32">
        {caseStudies.map((caseStudy) => (
          <FadeIn key={caseStudy.client}>
            <article>
              <Border className="grid grid-cols-4 gap-x-24 gap-y-8 pt-16">
                <div className="col-span-full lg:col-span-2 lg:max-w-2xl">
                    <p className="font-display text-4xl font-medium text-neutral-950">
                      <Link href={caseStudy.href}>{caseStudy.title}</Link>
                    </p>
                    <h3 className="mt-4 text-sm font-semibold text-neutral-950 sm:mt-4 lg:mt-4">
                      {caseStudy.service}
                    </h3>
                    <div className="mt-8 space-y-6 text-base text-neutral-600">
                      {caseStudy.summary.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    <div className="mt-8 flex">
                      <Button
                        href={caseStudy.href}
                        aria-label={`Read case study: ${caseStudy.client}`}
                      >
                        Read case study
                      </Button>
                    </div>
                    {caseStudy.testimonial && (
                      <Blockquote
                        author={caseStudy.testimonial.author}
                        className="mt-12"
                      >
                        {caseStudy.testimonial.content}
                      </Blockquote>
                    )}
                </div>
                <div className="col-span-full sm:flex sm:items-center sm:justify-between sm:gap-x-8 lg:col-span-2 lg:block">
                    <div className="sm:flex sm:items-center sm:gap-x-6 lg:block">
                      <Image
                        src={caseStudy.image}
                        alt={caseStudy.client}
                        className="h-64 w-full object-cover sm:h-80 lg:h-80 rounded-2xl"
                        unoptimized
                      />
                    </div>
                </div>
              </Border>
            </article>
          </FadeIn>
        ))}
      </div>
    </Container>
  )
}

const clients = [
  ['My Real Profit', logoMrp],
  ['Virtus Ventures', logoVirtus],
  ['Akkermanika', logoAkk],
  ['Schoolio', logoSchoolio],
]

// function Clients() {
//   return (
//     <Container className="mt-24 sm:mt-32 lg:mt-40">
//       <FadeIn>
//         <h2 className="font-display text-2xl font-semibold text-neutral-950">
//           You’re in good company
//         </h2>
//       </FadeIn>
//       <FadeInStagger className="mt-10" faster>
//         <Border as={FadeIn} />
//         <ul
//           role="list"
//           className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4"
//         >
//           {clients.map(([client, logo]) => (
//             <li key={client} className="group">
//               <FadeIn className="overflow-hidden">
//                 <Border className="pt-12 group-[&:nth-child(-n+2)]:-mt-px sm:group-[&:nth-child(3)]:-mt-px lg:group-[&:nth-child(4)]:-mt-px">
//                   <Image src={logo} alt={client} unoptimized />
//                 </Border>
//               </FadeIn>
//             </li>
//           ))}
//         </ul>
//       </FadeInStagger>
//     </Container>
//   )
// }

export const metadata = {
  title: 'Our Work',
  description:
    'We believe in efficiency and maximizing our resources to provide the best value to our clients.',
}

export default async function Work() {
  let caseStudies = await loadCaseStudies()

  return (
    <>
      <PageIntro
        eyebrow="Our work"
        title="We work with start-ups and global brands."
      >
        {/* <p>
          We believe in efficiency and maximizing our resources to provide the
          best value to our clients. The primary way we do that is by re-using
          the same five projects we’ve been developing for the past decade.
        </p> */}
      </PageIntro>

      <CaseStudies caseStudies={caseStudies} />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{ name: 'Simloud', logo: logoSimloudBlack }}
      >
        They demonstrated a deep understanding of our customer requirements 
        and business needs, grasped the complex functionality of our SaaS 
        portal, and designed an interface that was intuitive, elegant, and easy to use.
      </Testimonial>

      {/* <Clients /> */}

      <ContactSection />
    </>
  )
}
