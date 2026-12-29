import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { STATUS_OPTIONS } from '../data/statuses'
import { addShipment, getShipmentById, updateShipment } from '../services/ShipmentService'
import type { ShipmentInput } from '../types/Shipment'

const fields = [
  ['senderName', 'Sender Name'],
  ['receiverName', 'Receiver Name'],
  ['destination', 'Destination'],
] as const

export default function ShipmentFormComponent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const title = id ? 'Update Shipment' : 'Add Shipment'
  const [data, setData] = useState<ShipmentInput>({
    senderName: '', receiverName: '', destination: '', status: 'PENDING',
  })
  const [error, setError] = useState('')
  const [loadedId, setLoadedId] = useState<string>()
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    let active = true
    setError('')
    setLoadedId(undefined)
    getShipmentById(id).then(({ senderName, receiverName, destination, status }) => {
      if (active) {
        setData({ senderName, receiverName, destination, status })
        setLoadedId(id)
      }
    }).catch(() => {
      if (active) setError('Could not load the shipment.')
    })
    return () => { active = false }
  }, [id])

  function change(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target
    setData(previous => ({ ...previous, [name]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving || loadedId !== id) return
    if (fields.some(([name]) => !data[name].trim())) {
      setError('All fields are required!')
      return
    }
    setSaving(true)
    try {
      if (id) await updateShipment(id, data)
      else await addShipment(data)
      navigate('/')
    } catch {
      setError('An error occurred while saving the shipment.')
      setSaving(false)
    }
  }

  return (
    <>
      <h3 className="text-primary text-center">{title}</h3>
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <form onSubmit={submit} className="card p-3 shadow">
        <fieldset disabled={saving || loadedId !== id}>
          {fields.map(([name, label]) => (
            <div key={name} className="form-group mb-3">
              <label htmlFor={name}>{label}</label>
              <input className="form-control" id={name} name={name} value={data[name]} onChange={change} required />
            </div>
          ))}
          <div className="form-group mb-3">
            <label htmlFor="status">Status</label>
            <select className="form-select" id="status" name="status" value={data.status} onChange={change}>
              {STATUS_OPTIONS.map(status => <option key={status}>{status}</option>)}
            </select>
          </div>
        </fieldset>
        <div>
          <button disabled={saving || loadedId !== id} type="submit" className="btn btn-primary">{title}</button>
          <button disabled={saving} type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </>
  )
}
