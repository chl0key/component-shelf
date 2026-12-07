var e=`"use client";
// From Interaction Kit (https://github.com/armondschneider/interactionkit/blob/main/app/_components/sound/SoundToggle.tsx), MIT. Copyright (c) 2026 Armond Schneider.
// Adapted for Chloe's component shelf: framer-motion imports now use motion/react; relative imports point at this folder.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

type Props = {
	initialOn?: boolean;
	className?: string;
	playSound?: boolean;
	onToggle?: (on: boolean) => void;
};

export default function SoundToggle({
	initialOn = true,
	className = "",
	playSound = true,
	onToggle,
}: Props) {
	const [on, setOn] = useState(initialOn);
	const coolingDown = useRef(false);
	const cooldownTimer = useRef<number | null>(null);

	useEffect(() => () => {
		if (cooldownTimer.current) window.clearTimeout(cooldownTimer.current);
	}, []);

	const toggle = () => {
		if (coolingDown.current) return;

		coolingDown.current = true;
		cooldownTimer.current = window.setTimeout(() => {
			coolingDown.current = false;
			cooldownTimer.current = null;
		}, 220);

		const next = !on;
		setOn(next);
		onToggle?.(next);
		if (playSound) {
			new Audio(next ? "/sounds/toggleon.wav" : "/sounds/toggleoff.wav")
				.play()
				.catch(() => {});
		}
	};

	const label = on ? "Sound on" : "Sound off";

	return (
		<motion.button
			aria-pressed={on}
			aria-label={label}
			title={label}
			onClick={toggle}
			whileTap={{ scale: 0.9 }}
			className={\`cursor-pointer inline-flex items-center justify-center rounded-full p-1 text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white \${className}\`}
		>
			<AnimatePresence initial={false} mode="wait">
				<motion.span
					key={on ? "sound-on" : "sound-off"}
					initial={{ opacity: 0, scale: 0.84, rotate: on ? -8 : 8, filter: "blur(2px)" }}
					animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
					exit={{ opacity: 0, scale: 0.84, rotate: on ? 8 : -8, filter: "blur(2px)" }}
					transition={{ type: "spring", stiffness: 1000, damping: 36, mass: 0.25 }}
					className="inline-flex"
				>
					{on ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
				</motion.span>
			</AnimatePresence>
		</motion.button>
	);
}
`;export{e as default};