<template>
  <div class="flex min-h-screen bg-[#0f172a] text-white">
    <sidebar @change-page="currentPage = $event"/>
    <content :current-page="currentPage"/>
  </div>
</template>
<script setup lang="ts">
import Sidebar from "../components/sidebar.vue";
import Content from "../components/content.vue";

const currentPage = ref('chatbot')
</script>
