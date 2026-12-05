export type SocialPlatform = 'instagram' | 'facebook' | 'linkedin'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  handle: string
  url: string
}

/** Public contact address of the chapter (ideas, partnerships, questions). */
export const contactEmail = 'cs-enit@ieee.tn'

export const socialLinks: SocialLink[] = [
  {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@ieee.cs.enit.sbc',
    url: 'https://www.instagram.com/ieee.cs.enit.sbc/',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    handle: 'CS.IEEE.ENIT',
    url: 'https://www.facebook.com/CS.IEEE.ENIT',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: 'IEEE CS ENIT Student Chapter',
    url: 'https://www.linkedin.com/company/106629452/',
  },
]
