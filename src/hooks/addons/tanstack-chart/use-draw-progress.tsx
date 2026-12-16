import { useEffect, useState } from 'react'

/**
 * Tiến độ "tô dần từ trái sang phải" (0 -> 1) cho các mark vẽ bằng canvas.
 *
 * - Chạy lại từ đầu mỗi khi `drawKey` đổi (ví dụ đổi brand / khoảng thời gian).
 * - Trả về 0 ngay trong lần render mà `drawKey` đổi, nên không bị nháy một frame đầy đủ trước khi animation bắt đầu.
 * - Chạy đúng dưới React StrictMode (effect mount 2 lần) vì mỗi lần chạy đều tự cleanup.
 * - Tôn trọng `prefers-reduced-motion`.
 *
 * Dùng cùng class clip trên container:
 *   isDrawing && '[&_canvas]:[clip-path:inset(0_var(--clip-right)_0_0)]'
 *   style={{ '--clip-right': `${(1 - progress) * 100}%` }}
 */
export function useDrawProgress(active: boolean, drawKey = 'default', duration = 2500) {
	const [state, setState] = useState({ key: drawKey, value: 0 })

	useEffect(() => {
		if (!active) {
			setState((current) => (current.key === drawKey && current.value === 0 ? current : { key: drawKey, value: 0 }))
			return
		}

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setState({ key: drawKey, value: 1 })
			return
		}

		let raf = 0
		let started: number | undefined
		const tick = (time: number) => {
			started ??= time
			const p = Math.min((time - started) / duration, 1)
			setState({ key: drawKey, value: 1 - (1 - p) ** 4 }) // easeOutQuart: bắt đầu nhanh, chậm dần về cuối
			if (p < 1) raf = requestAnimationFrame(tick)
		}
		raf = requestAnimationFrame(tick)

		return () => cancelAnimationFrame(raf)
	}, [active, drawKey, duration])

	return state.key === drawKey ? state.value : 0
}
