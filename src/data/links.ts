export type SocialPlatform = 'instagram' | 'facebook' | 'linkedin'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  handle: string
  url: string
}

export interface EventSocial {
  platform: SocialPlatform
  url: string
}

export interface EventLink {
  name: string
  year?: number
  socials: EventSocial[]
}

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

export const events: EventLink[] = []
