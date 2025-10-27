<template>
  <aside class="w-64 bg-[#1e293b] p-4">
    <p class="cursor-pointer hover:text-blue-400" @click="$emit('change-page', 'chatbot')">Chatbot</p>
    <p class="cursor-pointer hover:text-blue-400" @click="$emit('change-page', 'settings')">Settings</p>
  </aside>
</template>
<script setup lang="ts">
</script>
