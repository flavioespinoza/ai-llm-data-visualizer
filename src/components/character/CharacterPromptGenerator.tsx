'use client'

/**
 * Main Character Prompt Generator Component
 */
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { generateCharacterPrompt } from '@/lib/prompt-generator'
import { useCharacterStore } from '@/lib/store/character-store'
import type { CharacterAttributes } from '@/types/character'
import { DEFAULT_POSES, DEFAULT_STYLE } from '@/types/character'
import { CharacterAttributeForm } from './CharacterAttributeForm'

export function CharacterPromptGenerator() {
	const {
		currentCharacter,
		currentPoses,
		currentStyle,
		generatedPrompt,
		setCharacter,
		setGeneratedPrompt,
		saveCharacterSheet,
		resetCharacter
	} = useCharacterStore()

	const [localPrompt, setLocalPrompt] = useState<string>('')
	const [copied, setCopied] = useState(false)

	// Update local prompt when generated prompt changes
	useEffect(() => {
		if (generatedPrompt) {
			setLocalPrompt(generatedPrompt)
		}
	}, [generatedPrompt])

	// Initialize with default character if none exists
	useEffect(() => {
		if (!currentCharacter) {
			const defaultCharacter: CharacterAttributes = {
				ageDescriptor: 'young',
				ethnicity1: 'Japanese',
				ethnicity2: 'Mexican',
				hairLength: 'long',
				hairStyle: 'straight',
				hairColor: 'black',
				hairHighlightColor: 'brown',
				eyeShape: 'almond-shaped',
				eyeColor: 'brown',
				skinTone: 'fair',
				breastSize: 'medium',
				bodyType: 'athletic',
				clothingState: 'naked'
			}
			setCharacter(defaultCharacter)
		}
	}, [currentCharacter, setCharacter])

	const handleGeneratePrompt = () => {
		if (!currentCharacter) return

		const prompt = generateCharacterPrompt(currentCharacter, currentPoses, currentStyle)
		setGeneratedPrompt(prompt)
		setLocalPrompt(prompt)
	}

	const handleCopyPrompt = async () => {
		if (localPrompt) {
			await navigator.clipboard.writeText(localPrompt)
			setCopied(true)
			setTimeout(() => setCopied(false), 2000)
		}
	}

	const handleSaveCharacter = () => {
		if (!currentCharacter) return

		const sheet = {
			id: crypto.randomUUID(),
			character: currentCharacter,
			poses: currentPoses,
			style: currentStyle,
			generatedPrompt: localPrompt || undefined,
			createdAt: new Date(),
			updatedAt: new Date()
		}

		saveCharacterSheet(sheet)
	}

	const handleReset = () => {
		resetCharacter()
		setLocalPrompt('')
	}

	return (
		<div className="mx-auto w-full max-w-7xl space-y-6 p-6">
			<div className="space-y-2">
				<h1 className="text-3xl font-bold tracking-tight">AI Character Prompt Generator</h1>
				<p className="text-muted-foreground">
					Create detailed prompts for AI image generation of anime video game characters
				</p>
			</div>

			<div className="grid gap-6 lg:grid-cols-2">
				{/* Left Column - Character Attributes */}
				<div className="space-y-6">
					<Card className="p-6">
						<h2 className="mb-4 text-xl font-semibold">Character Attributes</h2>
						{currentCharacter && <CharacterAttributeForm character={currentCharacter} />}
					</Card>

					<div className="flex gap-3">
						<Button onClick={handleGeneratePrompt} className="flex-1" disabled={!currentCharacter}>
							Generate Prompt
						</Button>
						<Button onClick={handleReset} variant="outline">
							Reset
						</Button>
					</div>
				</div>

				{/* Right Column - Generated Prompt */}
				<div className="space-y-6">
					<Card className="p-6">
						<h2 className="mb-4 text-xl font-semibold">Generated Prompt</h2>

						<Textarea
							value={localPrompt}
							onChange={(e) => setLocalPrompt(e.target.value)}
							placeholder="Your generated prompt will appear here..."
							className="min-h-[400px] font-mono text-sm"
						/>

						<div className="mt-4 flex gap-3">
							<Button
								onClick={handleCopyPrompt}
								variant="outline"
								disabled={!localPrompt}
								className="flex-1"
							>
								{copied ? 'Copied!' : 'Copy Prompt'}
							</Button>
							<Button onClick={handleSaveCharacter} variant="outline" disabled={!currentCharacter}>
								Save Character
							</Button>
						</div>
					</Card>

					{localPrompt && (
						<Card className="p-6">
							<h3 className="mb-2 text-lg font-semibold">Prompt Statistics</h3>
							<div className="text-muted-foreground space-y-1 text-sm">
								<p>Characters: {localPrompt.length}</p>
								<p>Words: {localPrompt.split(/\s+/).length}</p>
								<p>Lines: {localPrompt.split('\n').filter((l) => l.trim()).length}</p>
							</div>
						</Card>
					)}
				</div>
			</div>

			{/* Usage Instructions */}
			<Card className="p-6">
				<h2 className="mb-4 text-xl font-semibold">How to Use</h2>
				<ol className="text-muted-foreground list-inside list-decimal space-y-2 text-sm">
					<li>Configure your character attributes using the form on the left</li>
					<li>Click &quot;Generate Prompt&quot; to create the AI prompt</li>
					<li>
						Copy the prompt and paste it into your AI image generator (Venice AI, OpenArt, etc.)
					</li>
					<li>Save your character configuration for future use or modifications</li>
					<li>
						The prompt is optimized for anime-style character reference sheets with 4 distinct poses
					</li>
				</ol>
			</Card>
		</div>
	)
}
