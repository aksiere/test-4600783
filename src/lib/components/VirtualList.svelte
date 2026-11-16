<script>
	let { items, row, filter, more } = $props()

	const h = 24
	let top = $state(0)
	let height = $state(0)
	let list

	const start = $derived(Math.max(0, Math.floor(top / h) - 5))
	const end = $derived(Math.ceil((top + height) / h) + 5)

	$effect(() => {
		if (end >= items.length) more()
	})
</script>

<input placeholder='filter' oninput={(e) => {
	list.scrollTop = 0
	filter(e.currentTarget.value)
}} />

<div style:flex='1' style:min-height='0' style:overflow='auto' bind:this={list} bind:clientHeight={height} onscroll={(e) => (top = e.currentTarget.scrollTop)}>
	<div style:height='{items.length * h}px' style:padding-top='{start * h}px' style:box-sizing='border-box'>
		{#each items.slice(start, end) as item (item)}
			<div style:height='{h}px' style:display='flex'>{@render row(item)}</div>
		{/each}
	</div>
</div>
