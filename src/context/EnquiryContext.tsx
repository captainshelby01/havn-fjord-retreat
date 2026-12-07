import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { EnquiryDrawer } from '../components/EnquiryDrawer'
import { trackEnquiryEvent } from '../lib/enquiry'

type EnquiryContextValue = {
  enquiryOpen: boolean
  openEnquiry: () => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null)

export function useEnquiry() {
  const context = useContext(EnquiryContext)
  if (!context) throw new Error('useEnquiry must be used inside EnquiryProvider')
  return context
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const openEnquiry = useCallback(() => {
    trackEnquiryEvent('cta_click')
    setMenuOpen(false)
    setEnquiryOpen(true)
  }, [])
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), [])

  return (
    <EnquiryContext.Provider value={{ enquiryOpen, openEnquiry, menuOpen, setMenuOpen }}>
      {children}
      <EnquiryDrawer open={enquiryOpen} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  )
}
