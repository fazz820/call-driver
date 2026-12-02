import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../services/api'
import { siteConfig } from '../config/site'

const SiteSettingsContext = createContext(siteConfig)

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(siteConfig)

  useEffect(() => {
    api.getSiteSettings()
      .then((data) => setSettings({ ...siteConfig, ...data }))
      .catch(() => {})
  }, [])

  return <SiteSettingsContext.Provider value={settings}>{children}</SiteSettingsContext.Provider>
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext)
}
