import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'

const source = 'public/media/minha-historia.mp4'
const output = 'public/media/hls'
const { chapters } = JSON.parse(execFileSync('ffprobe', [
  '-v', 'error', '-show_chapters', '-of', 'json', source,
]))
if (!chapters.length) throw new Error('O MP4 precisa dos marcadores dos episódios.')

// Dois trechos de 1,5 s abrem cada episódio. Distribua o restante em blocos de até 2 s.
// Com hls_time 0, cada quadro-chave forçado inicia um segmento nas três qualidades.
const cuts = []
for (const chapter of chapters) {
  const start = Math.floor(Number(chapter.start_time) * 24) / 24
  const end = Number(chapter.end_time)
  cuts.push(start, start + 1.5)
  const count = Math.ceil((end - start - 3) / 2)
  for (let i = 0; i < count; i++) cuts.push(start + 3 + i * (end - start - 3) / count)
}

const staging = mkdtempSync('public/media/.hls-')
const hash = createHash('sha256')
const master = ['#EXTM3U', '#EXT-X-VERSION:7', '#EXT-X-INDEPENDENT-SEGMENTS']
for (const [size, rate, crf, audio] of [
  ['640x360', 160, 22, '80k'],
  ['854x480', 490, 21, '96k'],
  ['1280x720', 1300, 19, '128k'],
]) {
  const height = size.split('x')[1]
  const dir = `${staging}/${height}`
  mkdirSync(dir)
  console.log(`Gerando ${height}p…`)
  execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-i', source, '-map', '0:v:0', '-map', '0:a:0', '-map_chapters', '-1',
    '-vf', `scale=${size}:flags=lanczos,setsar=1`, '-c:v', 'libx264', '-threads:v', '3',
    '-preset', 'slow', '-profile:v', 'high', '-level:v', '3.1', '-pix_fmt', 'yuv420p',
    '-crf', String(crf), '-maxrate', `${rate}k`, '-bufsize', `${rate}k`,
    '-sc_threshold', '0', '-g', '48', '-keyint_min', '1', '-force_key_frames', cuts.join(','),
    '-c:a', 'aac', '-b:a', audio, '-f', 'hls', '-hls_segment_type', 'fmp4',
    '-hls_playlist_type', 'vod', '-hls_time', '0', '-hls_flags', 'independent_segments',
    '-hls_segment_filename', `${dir}/%03d.m4s`, `${dir}/index.m3u8`,
  ], { stdio: 'inherit' })

  const playlist = readFileSync(`${dir}/index.m3u8`, 'utf8')
  hash.update(playlist).update(readFileSync(`${dir}/init.mp4`))
  // Cada segmento de 1,5 a 2 s já está na janela de 1 a 3 s da RFC 8216.
  // Uma média de vários segmentos nunca supera o maior bitrate individual.
  let bits = 0, seconds = 0, peak = 0
  for (const [, duration, file] of playlist.matchAll(/#EXTINF:([\d.]+),\n(.+\.m4s)/g)) {
    const data = readFileSync(`${dir}/${file}`)
    hash.update(data)
    const length = data.length * 8
    bits += length
    seconds += Number(duration)
    peak = Math.max(peak, Math.ceil(length / Number(duration)))
  }
  master.push(
    `#EXT-X-STREAM-INF:BANDWIDTH=${peak},AVERAGE-BANDWIDTH=${Math.ceil(bits / seconds)},RESOLUTION=${size},FRAME-RATE=24.000,CODECS="avc1.64001f,mp4a.40.2"`,
    `${height}/index.m3u8`,
  )
}

// Só a lista principal tem URL fixa. O navegador pode guardar os demais arquivos.
const version = hash.digest('hex').slice(0, 12)
const lines = master.map(line => line.startsWith('#') ? line : `${version}/${line}`)
rmSync(output, { recursive: true, force: true })
mkdirSync(output)
renameSync(staging, `${output}/${version}`)
writeFileSync(`${output}/master.m3u8`, lines.join('\n') + '\n')
