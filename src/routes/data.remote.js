import { query } from '$app/server'

export const getItems = query(async () => {
	const res = await fetch(new URL('/api/items', 'http://localhost:3000'))
	if (!res.ok) throw new Error(`Express /api/items responded ${res.status}`)
	const items = await res.json()
	return items
})
