import { useEffect, useState } from 'react'
import { validateSettings } from '../validateSettings'
import './SettingsForm.css'

const STORAGE_KEY = 'flyrank-settings'

const EMPTY_SETTINGS = {
  displayName: '',
  email: '',
  website: '',
  bio: '',
  theme: 'system',
  emailNotifications: true,
}

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_SETTINGS
    return { ...EMPTY_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return EMPTY_SETTINGS
  }
}

function SettingsForm() {
  const [values, setValues] = useState(EMPTY_SETTINGS)
  const [saved, setSaved] = useState(EMPTY_SETTINGS)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('')

  useEffect(() => {
    const stored = loadSavedSettings()
    setValues(stored)
    setSaved(stored)
  }, [])

  function updateField(name, value) {
    const next = { ...values, [name]: value }
    setValues(next)
    setStatus('')
    if (touched[name]) {
      setErrors(validateSettings(next))
    }
  }

  function handleBlur(event) {
    const { name } = event.target
    const nextTouched = { ...touched, [name]: true }
    setTouched(nextTouched)
    setErrors(validateSettings(values))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateSettings(values)
    setErrors(nextErrors)
    setTouched({
      displayName: true,
      email: true,
      website: true,
      bio: true,
      theme: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      setStatus('')
      return
    }

    const cleaned = {
      ...values,
      displayName: values.displayName.trim(),
      email: values.email.trim(),
      website: values.website.trim(),
      bio: values.bio.trim(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned))
    setValues(cleaned)
    setSaved(cleaned)
    setStatus('Settings saved.')
  }

  function handleReset() {
    setValues(saved)
    setErrors({})
    setTouched({})
    setStatus('')
  }

  const visibleError = (name) => (touched[name] ? errors[name] : '')
  const bioCount = values.bio.length

  return (
    <form className="settings" onSubmit={handleSubmit} noValidate>
      <header className="settings__header">
        <h1>Settings</h1>
        <p>Update how your profile appears and how the app notifies you.</p>
      </header>

      {status && (
        <p className="settings__status" role="status">
          {status}
        </p>
      )}

      <fieldset className="settings__section">
        <legend>Profile</legend>

        <label className="field" htmlFor="displayName">
          Display name
          <input
            id="displayName"
            name="displayName"
            type="text"
            autoComplete="name"
            value={values.displayName}
            aria-invalid={Boolean(visibleError('displayName'))}
            aria-describedby={
              visibleError('displayName') ? 'displayName-error' : undefined
            }
            onChange={(event) => updateField('displayName', event.target.value)}
            onBlur={handleBlur}
          />
          {visibleError('displayName') && (
            <span id="displayName-error" className="field__error">
              {visibleError('displayName')}
            </span>
          )}
        </label>

        <label className="field" htmlFor="email">
          Email
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            aria-invalid={Boolean(visibleError('email'))}
            aria-describedby={visibleError('email') ? 'email-error' : undefined}
            onChange={(event) => updateField('email', event.target.value)}
            onBlur={handleBlur}
          />
          {visibleError('email') && (
            <span id="email-error" className="field__error">
              {visibleError('email')}
            </span>
          )}
        </label>

        <label className="field" htmlFor="website">
          Website
          <span id="website-hint" className="field__hint">
            Optional. Include https://.
          </span>
          <input
            id="website"
            name="website"
            type="url"
            inputMode="url"
            placeholder="https://example.com"
            value={values.website}
            aria-invalid={Boolean(visibleError('website'))}
            aria-describedby={
              visibleError('website') ? 'website-error' : 'website-hint'
            }
            onChange={(event) => updateField('website', event.target.value)}
            onBlur={handleBlur}
          />
          {visibleError('website') && (
            <span id="website-error" className="field__error">
              {visibleError('website')}
            </span>
          )}
        </label>

        <label className="field" htmlFor="bio">
          Bio
          <textarea
            id="bio"
            name="bio"
            rows="4"
            maxLength={200}
            value={values.bio}
            aria-invalid={Boolean(visibleError('bio'))}
            aria-describedby="bio-count"
            onChange={(event) => updateField('bio', event.target.value)}
            onBlur={handleBlur}
          />
          <span
            id="bio-count"
            className={bioCount > 160 ? 'field__count field__count--over' : 'field__count'}
          >
            {bioCount}/160
          </span>
          {visibleError('bio') && (
            <span className="field__error">{visibleError('bio')}</span>
          )}
        </label>
      </fieldset>

      <fieldset className="settings__section">
        <legend>Preferences</legend>

        <fieldset className="field">
          <legend>Theme</legend>
          <div className="choices">
            {[
              ['system', 'System'],
              ['light', 'Light'],
              ['dark', 'Dark'],
            ].map(([value, label]) => (
              <label key={value} className="choice">
                <input
                  type="radio"
                  name="theme"
                  value={value}
                  checked={values.theme === value}
                  onChange={(event) => updateField('theme', event.target.value)}
                  onBlur={handleBlur}
                />
                {label}
              </label>
            ))}
          </div>
          {visibleError('theme') && (
            <span className="field__error">{visibleError('theme')}</span>
          )}
        </fieldset>

        <label className="choice">
          <input
            type="checkbox"
            name="emailNotifications"
            checked={values.emailNotifications}
            onChange={(event) =>
              updateField('emailNotifications', event.target.checked)
            }
          />
          Email me when a review is ready
        </label>
      </fieldset>

      <div className="settings__actions">
        <button type="submit">Save settings</button>
        <button type="button" className="secondary" onClick={handleReset}>
          Reset
        </button>
      </div>
    </form>
  )
}

export default SettingsForm
