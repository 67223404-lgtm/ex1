import Link from 'next/link'

export default function About() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <Link href="/">หน้าแรก</Link>
        <Link href="/about">เกี่ยวกับฉัน</Link>
        <Link href="/contact">ติดต่อฉัน</Link>
      </nav>
      <h1>หน้าเกี่ยวกับฉัน</h1>
    </div>
  )
}