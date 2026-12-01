import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import SettingsForm from './SettingsForm.jsx'

function renderSettingsForm() {
  return {
    user: userEvent.setup(),
    ...render(<SettingsForm />),
  }
}

describe('SettingsForm', () => {
  it('does not show validation errors on first render', () => {
    render(<SettingsForm />)

    expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
    expect(document.querySelector('form')).toHaveAttribute('novalidate')
    expect(screen.getByLabelText('Display name')).not.toHaveAttribute(
      'aria-invalid',
      'true',
    )
  })

  it('validates the display name on blur and clears its error on change', async () => {
    const { user } = renderSettingsForm()
    const nameInput = screen.getByLabelText('Display name')

    await user.type(nameInput, '  A  ')
    await user.tab()
    expect(
      screen.getByText('Name must be 2-30 characters'),
    ).toBeInTheDocument()
    expect(nameInput).toHaveAttribute('aria-invalid', 'true')

    await user.clear(nameInput)
    await user.type(nameInput, 'Alex')
    expect(nameInput).not.toHaveAttribute('aria-invalid', 'true')
    expect(
      screen.queryByText('Name must be 2-30 characters'),
    ).not.toBeInTheDocument()
  })

  it('validates email and bio on blur and announces the bio over-limit count', async () => {
    const { user } = renderSettingsForm()
    const emailInput = screen.getByLabelText('Email')
    const bioInput = screen.getByLabelText('Bio')

    await user.type(emailInput, 'a@b')
    await user.tab()
    expect(
      screen.getByText('Enter a valid email address'),
    ).toBeInTheDocument()

    await user.type(bioInput, 'x'.repeat(161))
    expect(screen.getByText('161/160 - over the limit')).toBeInTheDocument()
    await user.tab()
    expect(
      screen.getByText('Bio must be 160 characters or fewer'),
    ).toBeInTheDocument()
  })

  it('associates each displayed field error with its invalid input', async () => {
    const { user } = renderSettingsForm()
    await user.type(screen.getByLabelText('Bio'), 'x'.repeat(161))
    await user.click(screen.getByRole('button', { name: 'Save settings' }))

    for (const [label, errorId, errorText] of [
      ['Display name', 'display-name-error', 'Name is required'],
      ['Email', 'email-error', 'Email is required'],
      ['Bio', 'bio-error', 'Bio must be 160 characters or fewer'],
    ]) {
      const input = screen.getByLabelText(label)
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(input).toHaveAttribute('aria-describedby', errorId)
      expect(document.getElementById(errorId)).toHaveTextContent(errorText)
    }
  })

  it('focuses the email input when it is the only invalid field', async () => {
    const { user } = renderSettingsForm()
    await user.type(screen.getByLabelText('Display name'), 'Alex')
    await user.type(screen.getByLabelText('Email'), 'a@b')
    await user.click(screen.getByRole('button', { name: 'Save settings' }))

    expect(screen.getByLabelText('Email')).toHaveFocus()
  })

  it('saves valid settings without reloading and hides the message on edits', async () => {
    const { user } = renderSettingsForm()
    await user.type(screen.getByLabelText('Display name'), 'Alex')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.type(screen.getByLabelText('Bio'), 'Hello')
    await user.selectOptions(screen.getByLabelText('Theme'), 'dark')
    await user.click(screen.getByLabelText('Email notifications'))
    await user.click(screen.getByRole('button', { name: 'Save settings' }))

    expect(screen.getByRole('status')).toHaveTextContent('Settings saved')

    await user.clear(screen.getByLabelText('Email'))
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('keeps the saved message hidden after a later failed submit', async () => {
    const { user } = renderSettingsForm()
    await user.type(screen.getByLabelText('Display name'), 'Alex')
    await user.type(screen.getByLabelText('Email'), 'alex@example.com')
    await user.click(screen.getByRole('button', { name: 'Save settings' }))
    expect(screen.getByRole('status')).toHaveTextContent('Settings saved')

    await user.clear(screen.getByLabelText('Email'))
    await user.click(screen.getByRole('button', { name: 'Save settings' }))

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(screen.getByText('Email is required')).toBeInTheDocument()
  })
})
