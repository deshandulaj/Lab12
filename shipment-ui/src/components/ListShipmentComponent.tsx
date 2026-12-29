import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteShipment, getShipments } from '../services/ShipmentService'
import type { Shipment } from '../types/Shipment'

const badges = {
  PENDING: 'bg-secondary',
  IN_TRANSIT: 'bg-warning text-dark',
  DELIVERED: 'bg-success',
}

export default function ListShipmentComponent() {
  const [rows, setRows] = useState<Shipment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getShipments()
      .then(setRows)
      .catch(() => setError('Could not load the shipments. Is the back end running?'))
      .finally(() => setLoading(false))
  }, [])

  async function remove(id: string) {
    if (!window.confirm('Delete this shipment?')) return
    setError('')
    try {
      await deleteShipment(id)
      setRows(previous => previous.filter(row => row.id !== id))
    } catch {
      setError('Could not delete the shipment.')
    }
  }

  return (
    <>
      <h3 className="text-primary">Shipment List <span className="badge bg-secondary">{rows.length}</span></h3>
      <button className="btn btn-primary mb-3" onClick={() => navigate('/add-shipment')}>Add Shipment</button>
      {error && <div role="alert" className="alert alert-danger">{error}</div>}
      {loading && <p>Loading shipments…</p>}
      {!loading && !rows.length && !error && <p className="text-muted">No shipments found.</p>}
      {rows.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>ID</th><th>Sender</th><th>Receiver</th><th>Destination</th><th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.senderName}</td>
                  <td>{row.receiverName}</td>
                  <td>{row.destination}</td>
                  <td><span className={'badge ' + badges[row.status]}>{row.status}</span></td>
                  <td className="text-nowrap">
                    <button className="btn btn-sm btn-primary me-2"
                      onClick={() => navigate('/update-shipment/' + row.id)}>Update</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(row.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
