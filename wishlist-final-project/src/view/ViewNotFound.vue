<template>
  <div>
    <p>Page not found. Maybe visit main menu?</p>
    <router-link to="/">
      <button class="button-style">Go!</button>
    </router-link>
  </div>
</template>

<style scoped>
div {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
