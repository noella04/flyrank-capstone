export function validateDisplayName(value) {
  const trimmedName = value.trim()

  if (!trimmedName) {
    return 'Name is required'
  }

  if (trimmedName.length < 2 || trimmedName.length > 30) {
    return 'Name must be 2-30 characters'
  }

  return ''
}

export function validateEmail(value) {
  if (!value.trim()) {
    return 'Email is required'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Enter a valid email address'
  }

  return ''
}

export function validateBio(value) {
  if (value.length > 160) {
    return 'Bio must be 160 characters or fewer'
  }

  return ''
}

export function validateSettings(settings) {
  return {
    displayName: validateDisplayName(settings.displayName),
    email: validateEmail(settings.email),
    bio: validateBio(settings.bio),
  }
}
