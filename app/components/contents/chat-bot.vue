<template>
  <div class="flex flex-col h-full bg-[#0f172a] text-white rounded-lg overflow-hidden">
    <!-- Chat area -->
    <div class="flex-1 p-4 space-y-4 overflow-y-auto">
      <div
          v-for="(m, i) in messages"
          :key="i"
          :class="['flex', m.role === 'user' ? 'justify-end' : 'justify-start']"
      >
        <div
            :class="[
            'p-3 rounded-lg w-fit max-w-md',
            m.role === 'user' ? 'bg-purple-600' : 'bg-[#1e1b4b]'
          ]"
        >
          <p class="whitespace-pre-wrap">{{ m.text }}</p>
          <span
              :class="[
              'text-xs block mt-1',
              m.role === 'user' ? 'text-gray-300 text-right' : 'text-gray-400'
            ]"
          >
            {{ m.time }}
          </span>
        </div>
      </div>

      <!-- pending bubble -->
      <div v-if="pending" class="flex justify-start">
        <div class="bg-[#1e1b4b] p-3 rounded-lg w-fit max-w-md">...</div>
      </div>
    </div>

    <!-- Input area -->
    <div class="p-4 bg-[#0f172a] flex items-center gap-2">
      <input
          v-model="message"
          @keyup.enter.exact="submit"
          type="text"
          placeholder="Ask me about anything..."
          :disabled="pending"
          class="flex-1 bg-[#0b1120] text-gray-300 placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none border border-gray-800 focus:border-purple-600 transition disabled:opacity-60"
      />
      <button
          @click="submit"
          :disabled="pending || !message.trim()"
          class="bg-purple-600 hover:bg-purple-700 p-3 rounded-xl flex items-center justify-center disabled:opacity-50"
      >
        <Icon icon="heroicons:paper-airplane" class="text-white w-6 h-6"/>
      </button>
    </div>
  </div>
</template>

<script setup>
import {Icon} from '@iconify/vue'

const message = ref('')
const pending = ref(false)
const messages = ref([
  {role: 'assistant', text: 'Hello, how can I help you today?'}
])

const now = () => {
  return new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})
}

const submit = async () => {
  const text = message.value
  if (!text || pending.value) return

  messages.value.push({role: 'user', text, time: now()})
  message.value = ''
  pending.value = true

  try {
    const res = await $fetch('/api/ollama', {
      method: 'POST',
      body: {
        conversationId: "124",
        requestMessage: text
      }
    })

    const reply = res?.data?.responseMessage || '...'
    messages.value.push({role: 'assistant', text: reply, time: now()})
  } catch (error) {
    console.error(error)
    messages.value.push({role: 'assistant', text: 'Sorry, something went wrong.', time: now()})
  } finally {
    pending.value = false
  }
}
</script>
