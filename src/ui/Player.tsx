/** O vídeo do YouTube, já tocando. O modo "nocookie" não guarda nada antes de tocar. */
export const Player = ({ id, start = 0, title }: { id: string; start?: number; title: string }) => (
  <iframe
    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&start=${start}`}
    title={title}
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    referrerPolicy="strict-origin-when-cross-origin"
    className="block size-full border-0"
  />
)
