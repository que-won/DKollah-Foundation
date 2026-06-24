<template>
  <div class="flex items-center justify-center p-8">
    <div class="spinner"></div>
  </div>
</template>

<style scoped>
.spinner {
  border: 4px solid rgba(215, 38, 56, 0.2);
  border-top: 4px solid #D72638;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
