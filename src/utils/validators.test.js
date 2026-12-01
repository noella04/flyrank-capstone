import { describe, expect, it } from 'vitest'
import {
  validateBio,
  validateDisplayName,
  validateEmail,
  validateSettings,
} from './validators.js'

describe('validateDisplayName', () => {
  it('requires a name', () => {
    expect(validateDisplayName('   ')).toBe('Name is required')
  })

  it('checks the trimmed name length', () => {
    expect(validateDisplayName('  A  ')).toBe('Name must be 2-30 characters')
    expect(validateDisplayName('A'.repeat(31))).toBe(
      'Name must be 2-30 characters',
    )
    expect(validateDisplayName('  Alex  ')).toBe('')
  })

  it('accepts names at the 2- and 30-character boundaries', () => {
    expect(validateDisplayName('Al')).toBe('')
    expect(validateDisplayName('A'.repeat(30))).toBe('')
  })
})

describe('validateEmail', () => {
  it('requires an email address', () => {
    expect(validateEmail('')).toBe('Email is required')
  })

  it('rejects malformed addresses and accepts name@domain.tld', () => {
    expect(validateEmail('a@b')).toBe('Enter a valid email address')
    expect(validateEmail('name@example.com')).toBe('')
  })
})

describe('validateBio', () => {
  it('allows an empty bio and exactly 160 characters', () => {
    expect(validateBio('')).toBe('')
    expect(validateBio('x'.repeat(160))).toBe('')
  })

  it('rejects a bio longer than 160 characters', () => {
    expect(validateBio('x'.repeat(161))).toBe(
      'Bio must be 160 characters or fewer',
    )
  })
})

describe('validateSettings', () => {
  it('returns field errors without validating preference controls', () => {
    expect(
      validateSettings({
        displayName: 'Alex',
        email: 'a@b',
        bio: 'x'.repeat(161),
      }),
    ).toEqual({
      displayName: '',
      email: 'Enter a valid email address',
      bio: 'Bio must be 160 characters or fewer',
    })
  })
})
