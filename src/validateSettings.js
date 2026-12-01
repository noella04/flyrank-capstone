const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const THEMES = ['system', 'light', 'dark']

/**
 * Returns a map of field name to error message.
 * An empty object means the values are valid.
 */
export function validateSettings(values) {
  const errors = {}

  const displayName = values.displayName.trim()
  if (!displayName) {
    errors.displayName = 'Display name is required.'
  } else if (displayName.length < 2) {
    errors.displayName = 'Use at least 2 characters.'
  } else if (displayName.length > 40) {
    errors.displayName = 'Keep the name under 40 characters.'
  }

  const email = values.email.trim()
  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  const website = values.website.trim()
  if (website) {
    try {
      const url = new URL(website)
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.website = 'Use an http or https URL.'
      }
    } catch {
      errors.website = 'Enter a full URL, including https://.'
    }
  }

  if (values.bio.length > 160) {
    errors.bio = 'Bio must be 160 characters or fewer.'
  }

  if (!THEMES.includes(values.theme)) {
    errors.theme = 'Choose a theme.'
  }

  return errors
}
