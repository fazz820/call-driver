import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api'
import { siteConfig } from '../config/site'

const SiteSettingsContext = createContext(siteConfig)

function normalizeSettings(data = {}) {
  const merged = { ...siteConfig, ...data }
  merged.phone = siteConfig.phone
  merged.whatsappNumber = siteConfig.whatsappNumber
  merged.whatsapp_number = siteConfig.whatsappNumber
  merged.address = siteConfig.address
  merged.location = siteConfig.location
  return merged
}

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(siteConfig)

  useEffect(() => {
    api.getSiteSettings()
      .then((data) => setSettings(normalizeSettings(data)))
      .catch(() => {})
  }, [])

  return <SiteSettingsContext.Provider value={settings}>{children}</SiteSettingsContext.Provider>
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext)
}
