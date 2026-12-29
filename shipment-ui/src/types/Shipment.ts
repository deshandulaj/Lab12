import type { STATUS_OPTIONS } from '../data/statuses'

export interface Shipment {
  id: string
  senderName: string
  receiverName: string
  destination: string
  status: typeof STATUS_OPTIONS[number]
}

export type ShipmentInput = Omit<Shipment, 'id'>
