import { useState } from 'react'
import axios from 'axios'

const OFFICES_URL = 'http://localhost:8080/api/offices'

function SaveOffice({ onOfficeChange }) {
  const [officeName, setOfficeName] = useState('')
  const [officeNumber, setOfficeNumber] = useState('')
  const [deleteNumber, setDeleteNumber] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [message, setMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  function getErrorMessage(error, action) {
    if (typeof error.response?.data === 'string') {
      return error.response.data
    }
    if (error.response) {
      return `Could not ${action} the office. Please check the office details.`
    }
    return 'Could not reach the offices server. Check that the backend is running.'
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setErrorMessage('')

    try {
      const response = await axios.post(`${OFFICES_URL}/save`, {
        name: officeName.trim(),
        number: Number(officeNumber),
      })

      setMessage(
        typeof response.data === 'string'
          ? response.data
          : 'Office saved successfully.',
      )
      setOfficeName('')
      setOfficeNumber('')
      onOfficeChange()
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'save'))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(event) {
    event.preventDefault()
    if (!window.confirm(`Delete office number ${deleteNumber}?`)) {
      return
    }

    setDeleting(true)
    setMessage('')
    setErrorMessage('')

    try {
      const response = await axios.delete(
        `${OFFICES_URL}/deleteByNumber/${encodeURIComponent(deleteNumber)}`,
      )
      setMessage(
        typeof response.data === 'string'
          ? response.data
          : 'Office deleted successfully.',
      )
      setDeleteNumber('')
      onOfficeChange()
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'delete'))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <section className="save-office-page">
      <h1>SAVE OFFICE</h1>
      <form className="office-entry-form" onSubmit={handleSubmit}>
        <div className="office-entry-row">
          <label htmlFor="office-name">OFFICE NAME:</label>
          <input
            id="office-name"
            type="text"
            value={officeName}
            onChange={(event) => setOfficeName(event.target.value)}
            required
          />
        </div>
        <div className="office-entry-row">
          <label htmlFor="office-number">OFFICE NUMBER:</label>
          <input
            id="office-number"
            type="number"
            step="1"
            value={officeNumber}
            onChange={(event) => setOfficeNumber(event.target.value)}
            required
          />
          <button type="submit" disabled={saving || deleting}>
            {saving ? 'SAVING...' : 'SAVE'}
          </button>
        </div>
      </form>

      {message && <p role="status">{message}</p>}
      {errorMessage && <p role="alert">{errorMessage}</p>}

      <h2>DELETE OFFICE</h2>
      <form className="office-delete-form" onSubmit={handleDelete}>
        <label className="visually-hidden" htmlFor="delete-office-number">
          Office number to delete
        </label>
        <input
          id="delete-office-number"
          type="number"
          step="1"
          placeholder="Office Number"
          value={deleteNumber}
          onChange={(event) => setDeleteNumber(event.target.value)}
          required
        />
        {' '}
        <button type="submit" disabled={saving || deleting}>
          {deleting ? 'DELETING...' : 'DELETE'}
        </button>
      </form>
    </section>
  )
}

export default SaveOffice
