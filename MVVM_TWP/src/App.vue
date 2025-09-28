

<template>
  <header>
    <NavBar/>
  </header>

    <main>
      <router-view />
    </main>

<footer>
  <FooTer/>
</footer>

</template>

<script>
import NavBar from './components/NavBar.vue';
import FooTer from './components/FooTer.vue';
export default{
  components:{NavBar, FooTer}
}
</script>
<style>

</style>
