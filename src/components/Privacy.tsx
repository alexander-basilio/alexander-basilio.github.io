import { ArrowLeft } from '@/components/slab'
import { useNavigate } from 'react-router-dom'
import { profile } from '@/data/profile'

/** Privacy notice. Update it if you add analytics or a form backend. */
export default function Privacy() {
  const navigate = useNavigate()

  return (
    <main className="legal-page" aria-label="Privacy Policy">
      <div className="legal-page__card">
        <button
          className="legal-page__back"
          onClick={() => navigate('/')}
          aria-label="Back to home"
        >
          <ArrowLeft weight="bold" size={15} aria-hidden="true" />
          Back to home
        </button>

        <h1 className="legal-page__title">Privacy Policy</h1>
        <p className="legal-page__updated">Last updated: December 19, 2026</p>

        <div className="legal-page__body">
          <h2>Who this covers</h2>
          <p>This is the personal portfolio of {profile.name}. This notice applies to this site only.</p>

          <h2>What is collected</h2>
          <p>The site has no analytics and no tracking cookies. The contact form does not store what you type: it opens your own email app with the message filled in.</p>

          <h2>How it is used</h2>
          <p>If you send that email, your address and message are used only to reply to you.</p>

          <h2>How long it is kept</h2>
          <p>Your theme and accessibility choices are saved in your own browser. You can ask for an email you sent to be deleted at any time.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
      </div>
    </main>
  )
}
