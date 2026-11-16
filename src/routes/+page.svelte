<script>
	import { page } from '$app/state'
	import { getItems, getState, addItem, selectItem, deselectItem, moveSelected } from './data.remote.js'
	import VirtualList from '#lib/components/VirtualList.svelte'

	const param = page.url.searchParams.get('limit')
	const size = param === 'all' ? Infinity : +param || 20

	let left = $state({ q: '', limit: size })
	let right = $state({ q: '', limit: size })

	const items = $derived(await getItems({ ...left }))
	const state = $derived(await getState())
	const taken = $derived(new Set(state.selected))
	const added = $derived(state.added.filter((id) => String(id).includes(left.q)))
	const available = $derived(added.concat(items).filter((id) => !taken.has(id)))
	const selected = $derived(state.selected.filter((id) => String(id).includes(right.q)).slice(0, right.limit))

	let newId = $state()
	let dragged

	async function add(e) {
		e.preventDefault()
		if (!(await addItem(newId))) return alert(`${newId} already exists`)
		newId = undefined
	}
</script>

<div style:display='grid' style:grid-template-columns='1fr 1fr' style:height='100%'>
	<div style:background='#eee' style:min-height='0' style:display='flex' style:flex-direction='column'>
		<form style:display='flex' onsubmit={add}>
			<input style:flex='1' type='number' min='0' placeholder='new id' required bind:value={newId} />
			<button>add</button>
		</form>

		<VirtualList
			items={available}
			loading={$state.eager(left.q) !== left.q}
			filter={(q) => (left = { q, limit: size })}
			more={() => items.length >= left.limit && (left.limit += 20)}
		>
			{#snippet row(id)}
				<button type='button' style:flex='1' onclick={() => selectItem(id)}>{id}</button>
			{/snippet}
		</VirtualList>
	</div>

	<div style:background='#eee' style:min-height='0' style:display='flex' style:flex-direction='column'>
		<VirtualList
			items={selected}
			filter={(q) => (right = { q, limit: size })}
			more={() => selected.length >= right.limit && (right.limit += 20)}
		>
			{#snippet row(id)}
				<div
					style:flex='1'
					style:display='flex'
					role='listitem'
					draggable='true'
					ondragstart={() => (dragged = id)}
					ondragover={(e) => e.preventDefault()}
					ondrop={() => moveSelected({ id: dragged, to: id })}
				>
					<button type='button' style:flex='1' onclick={() => deselectItem(id)}>{id}</button>
				</div>
			{/snippet}
		</VirtualList>
	</div>
</div>
