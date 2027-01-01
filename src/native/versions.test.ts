import { expect, it } from 'vitest'
import { decide, versionText } from './versions'

const pack = (versao: string, nativo = 'a') => ({ versao, nativo, url: '', sha256: '', tamanho: 1 })
const app = { versionName: '2027.01.01.1000', nativo: 'a', proxima: '', ruins: [] }
const now = '2027.01.01.1000'

it('o que fazer com a versão publicada', () => {
  const next = pack('2027.01.02.0900')
  expect(decide({ web: pack(now), apk: pack(now) }, now, app).kind).toBe('none')
  expect(decide({ web: next, apk: pack(now) }, now, app).kind).toBe('download')
  expect(decide({ web: next, apk: pack(now) }, now, { ...app, proxima: next.versao }).kind).toBe('downloaded')
  expect(decide({ web: next, apk: pack(now) }, now, { ...app, ruins: [next.versao] }).kind).toBe('none')
  expect(decide({ web: pack('2027.01.02.0900', 'b'), apk: pack('2027.01.02.0900', 'b') }, now, app).kind).toBe('apk')
})

it('mostra a versão como data', () => {
  expect(versionText('2027.01.01.1552')).toBe('01/01/2027, 15h52')
  expect(versionText('dev')).toBe('dev')
})
