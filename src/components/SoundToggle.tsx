import { useEffect, useSyncExternalStore } from 'react'
import { FaVolumeMute, FaVolumeUp } from 'react-icons/fa'
import { installClickSounds, installMusic, setSound, soundStore } from '../lib/sound'
import { useI18n } from '../i18n'

/** Navbar speaker button: turns the interface sounds and the background music on or off (off by default). */
export default function SoundToggle() {
  const { t } = useI18n()
  const on = useSyncExternalStore(soundStore.subscribe, soundStore.get, soundStore.server)
  useEffect(() => installClickSounds(), [])
  useEffect(() => installMusic(), [])
  const Icon = on ? FaVolumeUp : FaVolumeMute

  return (
    <button
      type="button"
      data-sound="none"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? t.nav.soundOff : t.nav.soundOn}
      title={on ? t.nav.soundOff : t.nav.soundOn}
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </button>
  )
}
