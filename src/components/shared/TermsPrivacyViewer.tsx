import { useState } from 'react'
import { Modal, View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native'
import { supabase } from '@/lib/supabase'

export default function TermsPrivacyViewer() {
  const [open, setOpen] = useState(false)
  const [content, setContent] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleOpen() {
    setOpen(true)
    setLoading(true)
    const { data } = await supabase.from('legal_documents').select('content').eq('id', true).maybeSingle()
    setContent(data?.content?.trim() || 'Nothing has been published yet.')
    setLoading(false)
  }

  return (
    <>
      <Pressable onPress={handleOpen} className="rounded-xl border border-gray-200 p-4">
        <Text className="font-medium text-gray-900">Terms of Use & Privacy Policy</Text>
      </Pressable>

      <Modal visible={open} animationType="fade" transparent onRequestClose={() => setOpen(false)}>
        <View className="flex-1 items-center justify-center bg-black/60 px-5">
          <View className="max-h-[85%] w-full rounded-2xl bg-white p-5">
            <Text className="mb-3 text-lg font-bold text-gray-900">Terms of Use & Privacy Policy</Text>
            {loading ? (
              <ActivityIndicator />
            ) : (
              <ScrollView className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
                <Text className="text-sm text-gray-800">{content}</Text>
              </ScrollView>
            )}
            <Pressable onPress={() => setOpen(false)} className="items-center rounded-full bg-[#0BC2D7] py-3">
              <Text className="font-semibold text-white">Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  )
}
