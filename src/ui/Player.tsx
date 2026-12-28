/** O vídeo do YouTube, já tocando. O modo "nocookie" não guarda nada antes de tocar. */
export const Player = ({ id, start = 0, title, captions }: { id: string; start?: number; title: string; captions?: boolean }) => (
  <iframe
    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&start=${start}${captions ? '&cc_load_policy=1&cc_lang_pref=pt-BR&hl=pt-BR' : ''}`}
    title={title}
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    referrerPolicy="strict-origin-when-cross-origin"
    className="block size-full border-0"
  />
)
