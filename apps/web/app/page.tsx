import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { HomeDesign } from './home-design/home-design'
export const metadata = {
  title: '도시연대 — 시민과 함께 만드는 도시',
  description: '걷고 싶은 도시가 살고 싶은 도시다. 시민과 함께 도시를 살피고 바꾸는 걷고싶은도시만들기시민연대.',
}
export default function Page() {
  const base = join(process.cwd(), 'app/home-design')
  return <HomeDesign html={readFileSync(join(base, 'home.html'), 'utf8')} css={readFileSync(join(base, 'home.css'), 'utf8')} />
}
