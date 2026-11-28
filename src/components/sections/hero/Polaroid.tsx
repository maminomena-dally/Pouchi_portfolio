import portrait320 from '@/assets/images/portrait-320.webp'
import portrait640 from '@/assets/images/portrait-640.webp'
import portrait960 from '@/assets/images/portrait-960.webp'
import portraitFallback from '@/assets/images/portrait-640.jpg'
import { profile } from '@/data/profile'

/** Taped polaroid with responsive, lazily decoded portrait. */
export function Polaroid() {
  return (
    <figure className="relative z-[1] m-0 w-[min(300px,62%)] -rotate-3 bg-white p-3 pb-12 shadow-polaroid motion-safe:animate-float">
      <span aria-hidden="true" className="absolute -top-3.5 left-1/2 -ml-[45px] h-[26px] w-[90px] rotate-2 bg-tape" />
      <picture>
        <source
          type="image/webp"
          srcSet={`${portrait320} 320w, ${portrait640} 640w, ${portrait960} 960w`}
          sizes="(min-width: 640px) 276px, 55vw"
        />
        <img
          src={portraitFallback}
          alt={`Portrait de ${profile.firstName} ${profile.middleName}`}
          width={640}
          height={800}
          fetchPriority="high"
          decoding="async"
          className="block aspect-[4/5] h-auto w-full bg-[#cfe0f0] object-cover"
        />
      </picture>
      <figcaption className="absolute right-4 bottom-3.5 left-4 font-serif text-xl text-body italic">
        {profile.nickname}, {profile.age} ans
      </figcaption>
    </figure>
  )
}
