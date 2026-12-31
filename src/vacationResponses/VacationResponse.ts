export type VacationResponse = {
  id: string
  isEnabled?: boolean
  fromDate?: string | null
  toDate?: string | null
  subject?: string | null
  textBody?: string | null
  htmlBody?: string | null
}
