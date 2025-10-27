<template>
  <main class="flex-1 bg-[#0f172a] p-6">
    <ChatBot v-if="currentPage === 'chatbot'"/>
    <Settings v-if="currentPage === 'settings'"/>
  </main>
</template>
<script setup lang="ts">
import ChatBot from "./contents/chat-bot.vue";
import Settings from "./contents/settings.vue";

defineProps({
  currentPage: String
})
</script>
