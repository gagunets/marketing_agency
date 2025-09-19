'use client'

import { useRef } from 'react'
import Image from 'next/image'
import {
  motion,
} from 'framer-motion'

const MotionImage = motion(Image)

export function JustImage(props) {
  let ref = useRef(null)

  return (
    <div ref={ref} className="group relative">
      <MotionImage alt="" {...props} />
      <div
        className="pointer-events-none absolute left-0 top-0 w-full opacity-0 transition duration-300 group-hover:opacity-100"
        aria-hidden="true"
      >
        <Image alt="" {...props} />
      </div>
    </div>
  )
}
