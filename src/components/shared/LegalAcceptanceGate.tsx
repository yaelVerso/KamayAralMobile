import { useEffect, useState } from 'react'
import { Modal, View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native'
import { supabase } from '@/lib/supabase'

export default function LegalAcceptanceGate({ studentId }: { studentId: string }) {
  const [content, setContent] = useState<string | null>(null)
  const [accepting, setAccepting] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function check() {
      const [{ data: doc }, { data: student }] = await Promise.all([
        supabase.from('legal_documents').select('content, version').eq('id', true).maybeSingle(),
        supabase.from('students').select('accepted_legal_version').eq('id', studentId).maybeSingle(),
      ])
      if (cancelled) return

      // Empty content means the admin hasn't written anything yet — don't
      // block students on a blank modal.
      if (doc?.content.trim() && student && student.accepted_legal_version < doc.version) {
        setContent(doc.content)
      }
    }
    check()
    return () => {
      cancelled = true
    }
  }, [studentId])

  async function handleAccept() {
    setAccepting(true)
    try {
      const { error } = await supabase.rpc('accept_legal_terms')
      if (!error) setContent(null)
    } finally {
      setAccepting(false)
    }
  }

  return (
    <Modal visible={content !== null} animationType="fade" transparent>
      <View className="flex-1 items-center justify-center bg-black/60 px-5">
        <View className="max-h-[85%] w-full rounded-2xl bg-white p-5">
          <Text className="mb-1 text-lg font-bold text-gray-900">Terms of Use & Privacy Policy</Text>
          <Text className="mb-3 text-xs text-gray-500">Please review and accept to continue using the app.</Text>
          <ScrollView className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
            <Text className="text-sm text-gray-800">{content}</Text>
          </ScrollView>
          <Pressable
            onPress={handleAccept}
            disabled={accepting}
            className="items-center rounded-full bg-[#0BC2D7] py-3"
          >
            {accepting ? <ActivityIndicator color="white" /> : <Text className="font-semibold text-white">I Agree</Text>}
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}
