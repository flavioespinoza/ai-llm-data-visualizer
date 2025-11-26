/**
 * Zustand store for character prompt generation state management
 */
import type {
	CharacterAttributes,
	CharacterSheet,
	PoseConfiguration,
	StyleConfiguration
} from '@/types/character'
import { DEFAULT_POSES, DEFAULT_STYLE } from '@/types/character'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CharacterState {
	// Current character being edited
	currentCharacter: CharacterAttributes | null

	// Current poses configuration
	currentPoses: PoseConfiguration

	// Current style configuration
	currentStyle: StyleConfiguration

	// Generated prompt
	generatedPrompt: string | null

	// Saved character sheets
	savedCharacters: CharacterSheet[]

	// Loading state
	isLoading: boolean

	// Error state
	error: string | null
}

interface CharacterActions {
	// Character mutations
	setCharacter: (character: CharacterAttributes) => void
	updateCharacterField: <K extends keyof CharacterAttributes>(
		field: K,
		value: CharacterAttributes[K]
	) => void
	resetCharacter: () => void

	// Pose mutations
	setPoses: (poses: PoseConfiguration) => void
	updatePose: <K extends keyof PoseConfiguration>(pose: K, value: PoseConfiguration[K]) => void

	// Style mutations
	setStyle: (style: StyleConfiguration) => void

	// Prompt mutations
	setGeneratedPrompt: (prompt: string) => void

	// Character sheet management
	saveCharacterSheet: (sheet: CharacterSheet) => void
	loadCharacterSheet: (id: string) => void
	deleteCharacterSheet: (id: string) => void

	// Utility actions
	setLoading: (loading: boolean) => void
	setError: (error: string | null) => void
	clearAll: () => void
}

type CharacterStore = CharacterState & CharacterActions

const initialState: CharacterState = {
	currentCharacter: null,
	currentPoses: DEFAULT_POSES,
	currentStyle: DEFAULT_STYLE,
	generatedPrompt: null,
	savedCharacters: [],
	isLoading: false,
	error: null
}

export const useCharacterStore = create<CharacterStore>()(
	persist(
		(set, get) => ({
			...initialState,

			// Character mutations
			setCharacter: (character) => {
				set({ currentCharacter: character, error: null })
			},

			updateCharacterField: (field, value) => {
				const current = get().currentCharacter
				if (current) {
					set({
						currentCharacter: {
							...current,
							[field]: value
						},
						error: null
					})
				}
			},

			resetCharacter: () => {
				set({ currentCharacter: null, generatedPrompt: null, error: null })
			},

			// Pose mutations
			setPoses: (poses) => {
				set({ currentPoses: poses, error: null })
			},

			updatePose: (pose, value) => {
				const current = get().currentPoses
				set({
					currentPoses: {
						...current,
						[pose]: value
					},
					error: null
				})
			},

			// Style mutations
			setStyle: (style) => {
				set({ currentStyle: style, error: null })
			},

			// Prompt mutations
			setGeneratedPrompt: (prompt) => {
				set({ generatedPrompt: prompt, error: null })
			},

			// Character sheet management
			saveCharacterSheet: (sheet) => {
				const saved = get().savedCharacters
				const existingIndex = saved.findIndex((s) => s.id === sheet.id)

				if (existingIndex >= 0) {
					// Update existing
					const updated = [...saved]
					updated[existingIndex] = {
						...sheet,
						updatedAt: new Date()
					}
					set({ savedCharacters: updated, error: null })
				} else {
					// Add new
					const newSheet = {
						...sheet,
						id: sheet.id || crypto.randomUUID(),
						createdAt: sheet.createdAt || new Date(),
						updatedAt: new Date()
					}
					set({ savedCharacters: [newSheet, ...saved], error: null })
				}
			},

			loadCharacterSheet: (id) => {
				const saved = get().savedCharacters
				const sheet = saved.find((s) => s.id === id)

				if (sheet) {
					set({
						currentCharacter: sheet.character,
						currentPoses: sheet.poses,
						currentStyle: sheet.style,
						generatedPrompt: sheet.generatedPrompt || null,
						error: null
					})
				} else {
					set({ error: `Character sheet with id ${id} not found` })
				}
			},

			deleteCharacterSheet: (id) => {
				const saved = get().savedCharacters
				set({
					savedCharacters: saved.filter((s) => s.id !== id),
					error: null
				})
			},

			// Utility actions
			setLoading: (loading) => {
				set({ isLoading: loading })
			},

			setError: (error) => {
				set({ error, isLoading: false })
			},

			clearAll: () => {
				set(initialState)
			}
		}),
		{
			name: 'character-storage',
			partialize: (state) => ({
				savedCharacters: state.savedCharacters,
				currentCharacter: state.currentCharacter,
				currentPoses: state.currentPoses,
				currentStyle: state.currentStyle,
				generatedPrompt: state.generatedPrompt
			})
		}
	)
)

// Selector hooks for better performance
export const useCurrentCharacter = () => useCharacterStore((state) => state.currentCharacter)

export const useCurrentPoses = () => useCharacterStore((state) => state.currentPoses)

export const useCurrentStyle = () => useCharacterStore((state) => state.currentStyle)

export const useGeneratedPrompt = () => useCharacterStore((state) => state.generatedPrompt)

export const useSavedCharacters = () => useCharacterStore((state) => state.savedCharacters)

export const useCharacterLoading = () => useCharacterStore((state) => state.isLoading)

export const useCharacterError = () => useCharacterStore((state) => state.error)
