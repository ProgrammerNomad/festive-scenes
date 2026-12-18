<script setup>
import {ref,onMounted,onBeforeUnmount} from 'vue';
import {attach} from '../../widget.js';
const host=ref(null);let dispose;
onMounted(()=>{dispose=attach(host.value)});
onBeforeUnmount(()=>dispose?.());
</script>
<template><div ref="host"></div></template>
