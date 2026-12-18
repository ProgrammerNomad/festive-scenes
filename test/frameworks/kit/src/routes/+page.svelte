<script>
import {onMount} from 'svelte';
import {attach} from '../../../widget.js';
let host;
onMount(()=>attach(host));
</script>
<div bind:this={host}></div>
