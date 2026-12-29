import axios from 'axios'
import type { Shipment, ShipmentInput } from '../types/Shipment'

const api = axios.create({ baseURL: 'http://localhost:8080/api/shipments', timeout: 10000 })

export async function getShipments(): Promise<Shipment[]> {
  return (await api.get<Shipment[]>('')).data
}

export async function getShipmentById(id: string): Promise<Shipment> {
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new Error('Invalid shipment ID')
  return (await api.get<Shipment>(id)).data
}

export async function addShipment(input: ShipmentInput): Promise<Shipment> {
  return (await api.post<Shipment>('', input)).data
}

export async function updateShipment(id: string, input: ShipmentInput): Promise<Shipment> {
  return (await api.put<Shipment>(id, input)).data
}

export async function deleteShipment(id: string): Promise<void> {
  await api.delete(id)
}

