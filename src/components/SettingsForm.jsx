import { useRef, useState } from 'react'
import {
  validateBio,
  validateDisplayName,
  validateEmail,
  validateSettings,
} from '../utils/validators.js'
import './SettingsForm.css'

const fieldValidators = {
  displayName: validateDisplayName,
  email: validateEmail,
  bio: validateBio,
}

const initialSettings = {
  displayName: '',
  email: '',
  bio: '',
  theme: 'system',
  emailNotifications: false,
}

function SettingsForm() {
  const [settings, setSettings] = useState(initialSettings)
  const [errors, setErrors] = useState({})
  const [saved, setSaved] = useState(false)
  const fieldRefs = useRef({})

  function updateField(field, value) {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [field]: value,
    }))
    setSaved(false)
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors
      }

      const error = fieldValidators[field](value)
      if (!error) {
        const nextErrors = { ...currentErrors }
        delete nextErrors[field]
        return nextErrors
      }

      return { ...currentErrors, [field]: error }
    })
  }

  function handleBlur(field) {
    const error = fieldValidators[field](settings[field])
    setErrors((currentErrors) => {
      if (!error) {
        const nextErrors = { ...currentErrors }
        delete nextErrors[field]
        return nextErrors
      }

      return { ...currentErrors, [field]: error }
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSaved(false)

    const nextErrors = validateSettings(settings)
    setErrors(nextErrors)

    const firstInvalidField = ['displayName', 'email', 'bio'].find(
      (field) => nextErrors[field],
    )

    if (firstInvalidField) {
      fieldRefs.current[firstInvalidField].focus()
      return
    }

    setSaved(true)
  }

  const bioOverLimit = settings.bio.length > 160

  return (
    <main className="settings-page">
      <section className="settings-card" aria-labelledby="settings-heading">
        <h1 id="settings-heading">Settings</h1>
        <p className="settings-intro">Manage your profile and preferences.</p>

        <form className="settings-form" noValidate onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="display-name">Display name</label>
            <input
              ref={(element) => {
                fieldRefs.current.displayName = element
              }}
              id="display-name"
              name="displayName"
              type="text"
              autoComplete="name"
              required
              value={settings.displayName}
              onChange={(event) =>
                updateField('displayName', event.target.value)
              }
              onBlur={() => handleBlur('displayName')}
              aria-invalid={Boolean(errors.displayName)}
              aria-describedby={
                errors.displayName ? 'display-name-error' : undefined
              }
            />
            {errors.displayName && (
              <p className="field-error" id="display-name-error">
                {errors.displayName}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              ref={(element) => {
                fieldRefs.current.email = element
              }}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={settings.email}
              onChange={(event) => updateField('email', event.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p className="field-error" id="email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="bio">Bio</label>
            <textarea
              ref={(element) => {
                fieldRefs.current.bio = element
              }}
              id="bio"
              name="bio"
              rows="4"
              value={settings.bio}
              onChange={(event) => updateField('bio', event.target.value)}
              onBlur={() => handleBlur('bio')}
              aria-invalid={Boolean(errors.bio)}
              aria-describedby={errors.bio ? 'bio-error' : undefined}
            />
            {errors.bio && (
              <p className="field-error" id="bio-error">
                {errors.bio}
              </p>
            )}
            <p
              className={`bio-counter${bioOverLimit ? ' bio-counter-error' : ''}`}
              aria-live="polite"
            >
              {settings.bio.length}/160
              {bioOverLimit ? ' - over the limit' : ''}
            </p>
          </div>

          <div className="form-field">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              name="theme"
              value={settings.theme}
              onChange={(event) => updateField('theme', event.target.value)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>

          <div className="checkbox-field">
            <input
              id="email-notifications"
              name="emailNotifications"
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(event) =>
                updateField('emailNotifications', event.target.checked)
              }
            />
            <label htmlFor="email-notifications">Email notifications</label>
          </div>

          <button type="submit">Save settings</button>
          {saved && (
            <p className="save-message" role="status">
              Settings saved
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default SettingsForm
