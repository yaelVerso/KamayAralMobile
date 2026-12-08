import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

export default function OfflineScreen({ onReload }: { onReload: () => void }) {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-white px-8">
      <Ionicons name="cloud-offline" size={64} color="#9CA3AF" />
      <Text className="text-center text-lg font-bold text-gray-900">No internet connection</Text>
      <Text className="text-center text-sm text-gray-500">
        Check your Wi-Fi or mobile data, then try again.
      </Text>
      <Pressable
        onPress={onReload}
        className="mt-2 flex-row items-center gap-2 rounded-full bg-[#0BC2D7] px-6 py-3"
      >
        <Ionicons name="reload" size={18} color="white" />
        <Text className="font-semibold text-white">Reload</Text>
      </Pressable>
    </View>
  )
}
