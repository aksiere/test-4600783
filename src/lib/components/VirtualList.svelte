<script>
	let { items, row, filter, more, loading } = $props()

	const h = 24
	let top = $state(0)
	let height = $state(0)
	let list
	let timer

	const start = $derived(Math.max(0, Math.floor(top / h) - 5))
	const end = $derived(Math.ceil((top + height) / h) + 5)

	function oninput(e) {
		const q = e.currentTarget.value
		clearTimeout(timer)
		timer = setTimeout(() => {
			list.scrollTop = 0
			filter(q)
		}, 300)
	}

	$effect(() => {
		if (end >= items.length) more()
	})
</script>

<input placeholder='filter' {oninput} />

{#if loading}loading…{/if}

<div style:flex='1' style:min-height='0' style:overflow='auto' style:display={loading ? 'none' : null} bind:this={list} bind:clientHeight={height} onscroll={(e) => (top = e.currentTarget.scrollTop)}>
	<div style:height='{items.length * h}px' style:padding-top='{start * h}px' style:box-sizing='border-box'>
		{#each items.slice(start, end) as item (item)}
			<div style:height='{h}px' style:display='flex'>{@render row(item)}</div>
		{/each}
	</div>
</div>
