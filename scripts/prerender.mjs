import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { renderProfile } from '../.seo-ssr/entry-server.js'

const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('Vite template is missing the prerender mount point')
const year = new Date().getUTCFullYear()
const render = isVi => {
  let page = template.replace(marker, () => `<div id="root" data-profile-year="${year}">${renderProfile(isVi, year)}</div>`)
  if (isVi) {
    page = page
      .replace('<html lang="en">', '<html lang="vi">')
      .replace(/<title>.*?<\/title>/, '<title>TS. Đặng Minh Tuấn | Nghiên cứu AI trong giáo dục</title>')
      .replace('Academic profile of Tuan Minh Dang, PhD, VNU University of Education. Research in pedagogical GenAI judgment, STEM education, assessment and human development in the AI era.', 'Hồ sơ học thuật TS. Đặng Minh Tuấn, Trường Đại học Giáo dục, ĐHQGHN. Nghiên cứu phán đoán sư phạm GenAI, giáo dục STEM, đánh giá và phát triển con người trong kỷ nguyên AI.')
      .replace('Tuan Minh Dang, PhD | Academic profile', 'TS. Đặng Minh Tuấn | Hồ sơ học thuật')
      .replace('Teacher education, STEM, educational assessment and human–AI judgment.', 'Đào tạo giáo viên, giáo dục STEM, đánh giá và phán đoán sư phạm với AI.')
      .replace('<link rel="canonical" href="https://diavn.github.io/about/">', '<link rel="canonical" href="https://diavn.github.io/about/vi/">')
      .replace('<meta property="og:url" content="https://diavn.github.io/about/">', '<meta property="og:url" content="https://diavn.github.io/about/vi/">')
  }
  return page
}
await writeFile(new URL('../dist/index.html', import.meta.url), render(false))
await mkdir(new URL('../dist/vi/', import.meta.url), { recursive: true })
await writeFile(new URL('../dist/vi/index.html', import.meta.url), render(true))
await rm(new URL('../.seo-ssr/', import.meta.url), { recursive: true, force: true })
