import { useLayoutEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import './App.css'

function App() {
  const [dark, setDark] = useState(() =>
    localStorage.getItem('theme') === 'dark' ||
    (localStorage.getItem('theme') === null &&
      window.matchMedia('(prefers-color-scheme: dark)').matches),
  )

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <main className="profile-page">
      <div className="page-shell">
        <header className="page-header">
          <p className="wordmark">AMAN SINGH / PROFILE</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            <span>{dark ? 'Light mode' : 'Dark mode'}</span>
          </Button>
        </header>

        <div className="intro">
          <p className="eyebrow">FULL-STACK DEVELOPER</p>
          <h1>Building useful software.</h1>
          <p>Based in Mumbai, India.</p>
        </div>

        <Card className="profile-card">
          <div className="profile-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="monogram">AS</div>
            <span className="art-caption">BACKEND / WEB / INFRASTRUCTURE</span>
          </div>

          <div className="profile-details">
            <CardHeader>
              <p className="eyebrow">PERSONAL PROFILE</p>
              <CardTitle><h2>Aman Singh</h2></CardTitle>
              <p className="role">Full-Stack Developer</p>
            </CardHeader>
            <CardContent>
              <p className="bio">
                I build scalable backends and infrastructure for web applications,
                pairing practical systems with clear interfaces.
              </p>
              <div className="skills-section">
                <p className="eyebrow">TECHNICAL SKILLS</p>
                <ul className="skills-list" aria-label="Technical skills">
                  {['Go', 'React', 'PostgreSQL'].map((skill) => (
                    <li key={skill}><Badge variant="secondary">{skill}</Badge></li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </div>
        </Card>
        <p className="page-note">Software for practical problems.</p>
      </div>
    </main>
  )
}

export default App
