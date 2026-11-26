import { useEffect, useState } from 'react'
import axios from 'axios'
import SaveOffice from './SaveOffice'
import LibraryHeader from './LibraryHeader'
import './Office.css'

const OFFICES_URL = 'http://localhost:8080/api/offices'

function Office() {
  const [offices, setOffices] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [deletingOfficeNumber, setDeletingOfficeNumber] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadOffices() {
      setLoading(true)
      setLoadError('')
      try {
        const response = await axios.get(OFFICES_URL, { signal: controller.signal })
        if (!Array.isArray(response.data)) {
          setLoadError('The offices endpoint must return a JSON array.')
          return
        }
        setOffices(response.data)
      } catch (error) {
        if (!axios.isCancel(error)) {
          setLoadError(
            error.response
              ? 'Could not load offices from the server.'
              : 'Could not reach the offices server. Check that the backend is running.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadOffices()
    return () => controller.abort()
  }, [refreshKey])

  function refreshOffices() {
    setRefreshKey((key) => key + 1)
  }

  const normalizedSearch = search.trim().toLocaleLowerCase()
  const filteredOffices = offices.filter((office) => {
    const name = String(office.name ?? '').toLocaleLowerCase()
    const number = String(office.number ?? office.officeNumber ?? '').toLocaleLowerCase()
    return name.includes(normalizedSearch) || number.includes(normalizedSearch)
  })

  async function deleteOffice(office) {
    const officeNumber = String(office.number ?? office.officeNumber)
    if (!window.confirm(`Delete office "${office.name}" (No. ${officeNumber})?`)) {
      return
    }

    setDeletingOfficeNumber(officeNumber)
    setActionError('')
    try {
      await axios.delete(
        `${OFFICES_URL}/deleteByNumber/${encodeURIComponent(officeNumber)}`,
      )
      setOffices((currentOffices) =>
        currentOffices.filter(
          (currentOffice) =>
            String(currentOffice.number ?? currentOffice.officeNumber) !== officeNumber,
        ),
      )
    } catch (error) {
      setActionError(
        error.response
          ? `Could not delete office ${officeNumber}. Please try again.`
          : 'Could not reach the offices server. Check that the backend is running.',
      )
    } finally {
      setDeletingOfficeNumber(null)
    }
  }

  return (
    <>
      <LibraryHeader />
    <main className="offices-page">
      <SaveOffice onOfficeChange={refreshOffices} />
      <hr className="office-section-divider" />

      <section className="offices-card" aria-labelledby="offices-list-heading">
        <h1 className="offices-title" id="offices-list-heading">ALL OFFICES</h1>
        <div className="offices-card-heading">
          <label className="office-search">
            <span className="visually-hidden">Search by office name or number</span>
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search offices..."
            />
          </label>
        </div>

        {loadError && <p className="office-message office-error" role="alert">{loadError}</p>}
        {actionError && <p className="office-message office-error" role="alert">{actionError}</p>}

        <div className="offices-table-scroll">
          <table className="offices-table">
            <thead>
              <tr>
                <th scope="col">No</th>
                <th scope="col">Office name</th>
                <th scope="col">Office number</th>
                <th scope="col" className="office-actions-heading">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="office-table-message" colSpan="4">Loading offices...</td>
                </tr>
              ) : filteredOffices.length > 0 ? (
                filteredOffices.map((office, index) => {
                  const officeNumber = String(office.number ?? office.officeNumber ?? '')
                  return (
                    <tr key={office.id ?? officeNumber}>
                      <td>{index + 1}</td>
                      <td className="office-name">{office.name}</td>
                      <td>{officeNumber}</td>
                      <td className="office-actions">
                        <button
                          className="office-delete-button"
                          type="button"
                          onClick={() => deleteOffice(office)}
                          disabled={deletingOfficeNumber !== null}
                          aria-label={`Delete office ${office.name}, number ${officeNumber}`}
                        >
                          {deletingOfficeNumber === officeNumber ? 'Deleting...' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td className="office-table-message" colSpan="4">
                    {offices.length === 0
                      ? 'No offices are available.'
                      : 'No offices match your search.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
    </>
  )
}

export default Office
