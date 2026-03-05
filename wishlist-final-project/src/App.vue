<template>
  <nav-bar></nav-bar>

  <div class="container">
    <router-view></router-view>
  </div>
</template>

<script>
import NavBar from "./components/layout/NavBar.vue";

export default {
  components: { NavBar },
};
</script>

<style>
* {
  box-sizing: border-box;
}
html {
  font-family: sans-serif;
}
body {
  margin: 0;
  background-color: #000012;
  color: #ffffff;
  font-family: "Century Gothic", sans-serif;
}
a {
  text-decoration: none;
}
.container {
  padding: 1rem;
}
.icon {
  color: #b8b5da;
}
.icon:hover {
  color: #a19cda;
}
.icon:active {
  color: #827bd9;
}
</style>
