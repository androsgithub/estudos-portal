/** As gravações do treino. Ficam no IndexedDB deste aparelho: não vão para a nuvem nem saem do navegador. */
export interface Recording {
  audio: Blob
  seconds: number
}

const open = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const r = indexedDB.open('estudos_gravacoes', 1)
    r.onupgradeneeded = () => void r.result.createObjectStore('audio')
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })

async function run<T>(mode: IDBTransactionMode, act: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open()
  try {
    return await new Promise<T>((resolve, reject) => {
      const t = db.transaction('audio', mode)
      const r = act(t.objectStore('audio'))
      t.oncomplete = () => resolve(r.result)
      t.onabort = () => reject(t.error)
    })
  } finally {
    db.close()
  }
}

/** Uma gravação por lugar: a nova fica no lugar da anterior. */
export const saveRecording = (key: string, r: Recording) => run('readwrite', (s) => s.put(r, key))
export const loadRecording = (key: string) => run<Recording | undefined>('readonly', (s) => s.get(key))
export const deleteRecording = (key: string) => run('readwrite', (s) => s.delete(key))
