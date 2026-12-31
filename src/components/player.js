const VIDEO = 'Y3UH_9ZV1-A'
const [localTrack] = Object.values(import.meta.glob('../assets/audio/*.mp3', { eager: true, query: '?url', import: 'default' }))

const createLocalSource = ({ onChange, onProgress, onError }) => {
  const audio = new Audio()
  audio.preload = 'none'
  audio.loop = true
  audio.src = localTrack
  audio.addEventListener('playing', () => onChange(true))
  audio.addEventListener('pause', () => onChange(false))
  audio.addEventListener('waiting', () => onChange(false))
  audio.addEventListener('timeupdate', () => onProgress(audio.currentTime / audio.duration || 0))

  return () => {
    if (!audio.paused) {
      audio.pause()
      return
    }
    audio.play().catch(onError)
  }
}

const loadYouTube = () => new Promise((resolve, reject) => {
  window.onYouTubeIframeAPIReady = () => resolve(window.YT)
  const script = document.createElement('script')
  script.src = 'https://www.youtube.com/iframe_api'
  script.onerror = () => {
    script.remove()
    reject(new Error('YouTube no disponible'))
  }
  document.head.append(script)
})

const createYouTubeSource = (root, { onChange, onProgress, onError }) => {
  const panel = root.querySelector('.player__panel')
  let video
  let loading = false

  panel.querySelector('.player__link').href = `https://www.youtube.com/watch?v=${VIDEO}`
  panel.querySelector('.player__close').addEventListener('click', () => {
    video?.pauseVideo?.()
    panel.hidden = true
    root.querySelector('.player__button').focus()
  })

  setInterval(() => {
    if (video?.getPlayerState?.() === 1) {
      onProgress(video.getCurrentTime() / video.getDuration() || 0)
    }
  }, 1000)

  return async () => {
    if (video?.getPlayerState?.() === 1) {
      video.pauseVideo()
      return
    }

    panel.hidden = false

    if (video) {
      video.playVideo?.()
      return
    }

    if (loading) {
      return
    }

    loading = true
    try {
      const YT = await loadYouTube()
      video = new YT.Player(panel.querySelector('.player__video > div'), {
        videoId: VIDEO,
        host: 'https://www.youtube-nocookie.com',
        width: 256,
        height: 200,
        playerVars: { playsinline: 1, rel: 0, loop: 1, playlist: VIDEO },
        events: {
          onReady: ({ target }) => !panel.hidden && target.playVideo(),
          onStateChange: ({ data }) => onChange(data === 1),
          onError,
        },
      })
    } catch {
      onError()
    }
    loading = false
  }
}

export const initPlayer = () => {
  const root = document.querySelector('[data-player]')
  const button = root.querySelector('.player__button')
  const progress = root.querySelector('.player__progress > span')
  const status = root.querySelector('.player__status')

  const events = {
    onChange: (playing) => {
      root.classList.toggle('is-playing', playing)
      button.setAttribute('aria-label', `${playing ? 'Pausar' : 'Reproducir'} In the Pool, de Kensuke Ushio`)
      status.textContent = ''
    },
    onProgress: (value) => {
      progress.style.transform = `scaleX(${value})`
    },
    onError: () => {
      root.classList.remove('is-playing')
      status.textContent = 'No se ha podido reproducir la canción.'
    },
  }

  const toggle = localTrack ? createLocalSource(events) : createYouTubeSource(root, events)
  button.addEventListener('click', toggle)
}
