/**
 * TypeScript types and interfaces for AI character prompt generation
 */

// Character Attribute Types
export type AgeDescriptor = 'young' | 'mature' | 'teenage' | 'youthful'

export type Ethnicity =
	| 'Japanese'
	| 'Mexican'
	| 'Swedish'
	| 'Nigerian'
	| 'German'
	| 'Irish'
	| 'Korean'
	| 'Egyptian'
	| 'French'
	| 'Brazilian'
	| 'Chinese'
	| 'Indian'
	| 'Italian'
	| 'Spanish'
	| 'Russian'
	| 'Thai'
	| 'Vietnamese'
	| 'Filipino'
	| 'Greek'
	| 'Turkish'

export type HairLength = 'short' | 'long' | 'shoulder-length' | 'waist-length' | 'knee-length'

export type HairStyle =
	| 'straight'
	| 'wavy'
	| 'curly'
	| 'spiky'
	| 'braided'
	| 'ponytail'
	| 'bun'
	| 'messy'
	| 'twin-tails'
	| 'bob-cut'
	| 'pixie-cut'

export type HairColor =
	| 'black'
	| 'silver'
	| 'blonde'
	| 'pink'
	| 'blue'
	| 'green'
	| 'red'
	| 'purple'
	| 'white'
	| 'orange'
	| 'brown'
	| 'multicolor'

export type HighlightColor =
	| 'brown'
	| 'silver'
	| 'white'
	| 'pink'
	| 'blue'
	| 'gold'
	| 'red'
	| 'purple'
	| 'green'
	| 'none'

export type EyeShape =
	| 'round'
	| 'almond-shaped'
	| 'sharp'
	| 'gentle'
	| 'narrow'
	| 'wide'
	| 'upturned'
	| 'downturned'

export type EyeColor =
	| 'brown'
	| 'blue'
	| 'green'
	| 'hazel'
	| 'amber'
	| 'grey'
	| 'red'
	| 'violet'
	| 'gold'
	| 'heterochromia'

export type SkinTone = 'pale' | 'fair' | 'light' | 'olive' | 'tan' | 'brown' | 'dark' | 'ebony'

export type BreastSize = 'flat-chested' | 'small' | 'medium' | 'large' | 'huge'

export type BodyType =
	| 'slender'
	| 'athletic'
	| 'curvy'
	| 'muscular'
	| 'petite'
	| 'lithe'
	| 'voluptuous'
	| 'toned'
	| 'stocky'

export type PoseType = 'front' | 'side' | 'back' | 'three-quarter'

export type ClothingState = 'naked' | 'clothed' | 'partially-clothed'

// Main Character Interface
export interface CharacterAttributes {
	// Basic Info
	name?: string
	ageDescriptor: AgeDescriptor
	ethnicity1: Ethnicity
	ethnicity2?: Ethnicity

	// Hair
	hairLength: HairLength
	hairStyle: HairStyle
	hairColor: HairColor
	hairHighlightColor: HighlightColor

	// Face
	eyeShape: EyeShape
	eyeColor: EyeColor
	skinTone: SkinTone

	// Body
	breastSize: BreastSize
	bodyType: BodyType

	// Clothing & State
	clothingState: ClothingState

	// Additional Attributes
	additionalFeatures?: string[]
}

// Pose Configuration
export interface PoseConfiguration {
	pose1: PoseDefinition
	pose2: PoseDefinition
	pose3: PoseDefinition
	pose4: PoseDefinition
}

export interface PoseDefinition {
	type: PoseType
	description: string
	viewDirection: string
}

// Style Configuration
export interface StyleConfiguration {
	quality: string[]
	artStyle: string[]
	background: BackgroundStyle
	styleNotes: string[]
}

export interface BackgroundStyle {
	type: string
	color: string
	description: string
}

// Complete Character Sheet
export interface CharacterSheet {
	id?: string
	character: CharacterAttributes
	poses: PoseConfiguration
	style: StyleConfiguration
	generatedPrompt?: string
	createdAt?: Date
	updatedAt?: Date
}

// Default Values
export const DEFAULT_POSES: PoseConfiguration = {
	pose1: {
		type: 'front',
		description:
			'Front view, standing, facing directly at the viewer, shoulders squared to the camera',
		viewDirection: 'facing directly at the viewer'
	},
	pose2: {
		type: 'side',
		description: 'Side view, standing, looking directly over her shoulder at the camera',
		viewDirection: 'looking over shoulder at camera'
	},
	pose3: {
		type: 'back',
		description:
			'Back view, standing, back completely towards the viewer, looking over her shoulder',
		viewDirection: 'back to viewer, looking over shoulder'
	},
	pose4: {
		type: 'three-quarter',
		description:
			'Three-quarter view, standing, facing the camera with her right shoulder towards the viewer',
		viewDirection: 'right shoulder towards viewer'
	}
}

export const DEFAULT_STYLE: StyleConfiguration = {
	quality: ['masterpiece', 'best quality', 'anime style'],
	artStyle: ['clean lineart', 'cel shading'],
	background: {
		type: 'simple',
		color: 'light grey',
		description: 'flat, light grey background, clean, no artifacts, no text, no shadows'
	},
	styleNotes: [
		'sharp lines',
		'vibrant but not overly saturated colors',
		'avoid realism',
		'stylized anime aesthetic'
	]
}
