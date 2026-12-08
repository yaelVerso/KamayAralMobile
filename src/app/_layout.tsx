import '../global.css'
import { useEffect, useState } from 'react'
import { Slot } from 'expo-router'
import NetInfo from '@react-native-community/netinfo'
import { AuthProvider, useAuth } from '@/lib/auth-context'
import OfflineScreen from '@/components/shared/OfflineScreen'

function AppGate() {
  const { retry } = useAuth()
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const nowOffline = state.isConnected === false
      // retry the session check that may have stalled while we were offline —
      // without this, coming back online left the app showing a blank screen
      // until it was force-closed and reopened
      if (!nowOffline) retry()
      setOffline(nowOffline)
    })
    return unsubscribe
  }, [retry])

  if (offline) {
    return (
      <OfflineScreen
        onReload={() => {
          NetInfo.fetch().then((state) => {
            const nowOffline = state.isConnected === false
            if (!nowOffline) retry()
            setOffline(nowOffline)
          })
        }}
      />
    )
  }

  return <Slot />
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppGate />
    </AuthProvider>
  )
}
