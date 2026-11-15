<script>
	import { getItems } from './data.remote.js'
</script>

<svelte:boundary>
	<div style:display='grid' style:grid-template-columns='1fr 1fr' style:height='100%' style:padding='1rem' style:gap='1rem'>
		<div style:background='#eee' style:display='flex' style:flex-direction='column'>
			{#each await getItems() as item (item.id)}
				<span>{item.id}</span>
			{/each}
		</div>

		<div style:background='#eee'>

		</div>
	</div>
</svelte:boundary>
