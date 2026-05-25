<template>
  <div class="background"></div>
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
  /* background-color: #000012; */
  /* background-image: radial-gradient(
    ellipse 1900px 600px at 10% 90%,
    #469f84,
    black
  ); */
  background: black;
  color: #ffffff;
  font-family: "Ubuntu", sans-serif;
}

.background {
  height: 100%;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: -1;
  background:
    linear-gradient(to bottom, #0b0e0fae 0%, transparent),
    url("images/green_gradient.png") 50% 100% / cover no-repeat border-box;
}

@supports (display: grid) {
  html {
    height: 100%;
  }

  body {
    height: 100%;
    display: grid;
    grid-template-rows: [main-start] 1fr [main-end];
    grid-template-areas: "main";
  }
}

a {
  text-decoration: none;
}

.container {
  padding: 0 1rem;
  margin-top: 4.5rem;
  display: flow-root;
  grid-area: main;
}

.icon {
  color: #ccc;
}

.icon:hover {
  color: #777;
}

.button-style {
  background-color: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px) saturate(6);
  height: 2.5rem;
  margin-top: 0.7rem;
  width: 10rem;
  min-width: 10rem;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  border: 1px solid rgba(0, 0, 0, 0.6);
  border-radius: 5px;
}

.button-style:hover {
  backdrop-filter: saturate(4);
}

.button-style:active {
  backdrop-filter: saturate(3);
}

.button-style:disabled {
  color: #555555a2;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: saturate(3);
}

.cancel-button {
  background-color: rgba(0, 0, 0, 0.7);
  color: #999;
}

.cancel-button:active {
  background-color: rgba(0, 0, 0, 0.75);
}

.modal-button:active {
  background-color: rgba(255, 255, 255, 0.5);
}

label {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 0.7rem;
}

.mode-switch {
  margin-top: 0.3rem;
  font-size: 12px;
  font-weight: 300;
  color: #b2ffe8;
}

.mode-switch:active {
  color: #96d7c4;
}

.centering {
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
