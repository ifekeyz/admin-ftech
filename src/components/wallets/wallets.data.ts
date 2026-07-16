export interface DebitAccountOption {
  value: string
  label: string
}

// TODO: replace with a live GET (debit accounts list) once the backend
// ships it — see docs/API-INTEGRATION-PLAN.md gotcha #7.
export const DEBIT_ACCOUNT_OPTIONS: DebitAccountOption[] = [
  { value: '0111296956', label: 'Treasury — NGN (0111296956)' },
  { value: '0111296957', label: 'Settlement — NGN (0111296957)' },
]
