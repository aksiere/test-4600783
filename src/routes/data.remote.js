import { query, command } from '$app/server'
import { readFile, writeFile } from 'node:fs/promises'

const file = 'src/lib/state.json'
const read = async () => JSON.parse(await readFile(file, 'utf8'))

let base
const readBase = async () => (base ??= await (await fetch(`http://localhost:${process.env.PORT || 3000}/api/items`)).json())

async function save(state) {
	await writeFile(file, JSON.stringify(state))
	getState().refresh()
}

export const getItems = query('unchecked', async ({ q, limit }) => {
	const items = []
	for (const id of await readBase()) {
		if (items.length >= limit) break
		if (String(id).includes(q)) items.push(id)
	}
	return items
})

export const getState = query(read)

export const addItem = command('unchecked', async (id) => {
	if (!Number.isInteger(id) || id < 0) return false
	const state = await read()
	if (state.added.includes(id) || (await readBase()).includes(id)) return false
	state.added.unshift(id)
	await save(state)
	return true
})

export const selectItem = command('unchecked', async (id) => {
	const state = await read()
	if (!state.selected.includes(id)) state.selected.push(id)
	await save(state)
})

export const deselectItem = command('unchecked', async (id) => {
	const state = await read()
	state.selected = state.selected.filter((x) => x !== id)
	await save(state)
})

export const moveSelected = command('unchecked', async ({ id, to }) => {
	const state = await read()
	const from = state.selected.indexOf(id)
	const target = state.selected.indexOf(to)
	if (from < 0 || target < 0) return
	state.selected.splice(target, 0, ...state.selected.splice(from, 1))
	await save(state)
})
