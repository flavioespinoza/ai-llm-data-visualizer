/**
 * AI Prompt Generator for Anime Character Sheets
 */
import type {
	CharacterAttributes,
	CharacterSheet,
	PoseConfiguration,
	StyleConfiguration
} from '@/types/character'

/**
 * Generate character description from attributes
 */
function generateCharacterDescription(character: CharacterAttributes): string {
	const parts: string[] = []

	// Age and ethnicity
	const ethnicityParts = [character.ethnicity1]
	if (character.ethnicity2) {
		ethnicityParts.push(character.ethnicity2)
	}
	const ethnicityStr = `${ethnicityParts.join(' and ')} descent`

	parts.push(`a single beautiful ${character.ageDescriptor} woman`)
	parts.push(ethnicityStr)

	// Hair
	const hairParts: string[] = []
	hairParts.push(character.hairLength)
	if (character.hairStyle !== 'straight') {
		hairParts.push(character.hairStyle)
	}
	hairParts.push(character.hairColor)
	hairParts.push('hair')

	if (character.hairHighlightColor !== 'none') {
		hairParts.push(`with ${character.hairHighlightColor} highlights`)
	}

	parts.push(hairParts.join(' '))

	// Eyes
	parts.push(`${character.eyeShape} ${character.eyeColor} eyes`)

	// Skin tone
	parts.push(`${character.skinTone} skin`)

	// Body type
	parts.push(`${character.bodyType} build`)
	parts.push(`${character.breastSize} chest`)

	// Clothing state
	if (character.clothingState === 'naked') {
		parts.push('completely naked, no clothing, no jewelry, anatomically correct')
	} else if (character.clothingState === 'partially-clothed') {
		parts.push('partially clothed')
	} else {
		parts.push('clothed')
	}

	// Additional features
	if (character.additionalFeatures && character.additionalFeatures.length > 0) {
		parts.push(...character.additionalFeatures)
	}

	return parts.join(', ')
}

/**
 * Generate pose descriptions
 */
function generatePoseDescriptions(poses: PoseConfiguration): string {
	const poseDescriptions: string[] = []

	poseDescriptions.push(`Pose 1: ${poses.pose1.description}.`)
	poseDescriptions.push(`Pose 2: ${poses.pose2.description}.`)
	poseDescriptions.push(`Pose 3: ${poses.pose3.description}.`)
	poseDescriptions.push(`Pose 4: ${poses.pose4.description}.`)

	return poseDescriptions.join(' ')
}

/**
 * Generate style section
 */
function generateStyleSection(style: StyleConfiguration): string {
	const sections: string[] = []

	// Background
	sections.push(`Background: ${style.background.description}`)

	// Style notes
	if (style.styleNotes.length > 0) {
		sections.push(`Style Notes: ${style.styleNotes.join(', ')}.`)
	}

	return sections.join('\n\n')
}

/**
 * Main prompt generator function
 */
export function generateCharacterPrompt(
	character: CharacterAttributes,
	poses: PoseConfiguration,
	style: StyleConfiguration
): string {
	const sections: string[] = []

	// Quality and style tags
	const qualityTags = [...style.quality, ...style.artStyle].join(', ')
	sections.push(qualityTags)

	// Character type
	sections.push('reference sheet, character turnaround, full body')

	// Pose count
	sections.push('four distinct poses')

	// Character description
	const characterDesc = generateCharacterDescription(character)
	sections.push(characterDesc)

	// Build main section
	const mainSection = sections.join(', ') + '.'

	// Pose descriptions
	const poseSection = generatePoseDescriptions(poses)

	// Style section
	const styleSection = generateStyleSection(style)

	// Combine all sections
	return `${mainSection}\n\n${poseSection}\n\n${styleSection}`
}

/**
 * Generate prompt from complete character sheet
 */
export function generatePromptFromSheet(sheet: CharacterSheet): string {
	return generateCharacterPrompt(sheet.character, sheet.poses, sheet.style)
}

/**
 * Parse and validate character prompt
 */
export function validateCharacterPrompt(prompt: string): {
	valid: boolean
	errors: string[]
} {
	const errors: string[] = []

	if (!prompt || prompt.trim().length === 0) {
		errors.push('Prompt cannot be empty')
	}

	if (prompt.length < 50) {
		errors.push('Prompt is too short (minimum 50 characters)')
	}

	if (prompt.length > 5000) {
		errors.push('Prompt is too long (maximum 5000 characters)')
	}

	return {
		valid: errors.length === 0,
		errors
	}
}

/**
 * Export prompt to different formats
 */
export function exportPrompt(prompt: string, format: 'text' | 'json' | 'markdown'): string {
	switch (format) {
		case 'json':
			return JSON.stringify({ prompt }, null, 2)

		case 'markdown':
			return `# Character Prompt\n\n\`\`\`\n${prompt}\n\`\`\``

		case 'text':
		default:
			return prompt
	}
}

/**
 * Generate a random character for testing/inspiration
 */
export function generateRandomCharacter(): CharacterAttributes {
	const ethnicities: CharacterAttributes['ethnicity1'][] = [
		'Japanese',
		'Mexican',
		'Swedish',
		'Korean',
		'Brazilian'
	]
	const hairColors: CharacterAttributes['hairColor'][] = [
		'black',
		'blonde',
		'brown',
		'red',
		'silver'
	]
	const eyeColors: CharacterAttributes['eyeColor'][] = ['brown', 'blue', 'green', 'hazel']

	const randomEthnicity1 = ethnicities[Math.floor(Math.random() * ethnicities.length)]
	const randomEthnicity2 =
		Math.random() > 0.5 ? ethnicities[Math.floor(Math.random() * ethnicities.length)] : undefined

	return {
		ageDescriptor: 'young',
		ethnicity1: randomEthnicity1,
		ethnicity2: randomEthnicity2,
		hairLength: 'long',
		hairStyle: 'straight',
		hairColor: hairColors[Math.floor(Math.random() * hairColors.length)],
		hairHighlightColor: 'none',
		eyeShape: 'almond-shaped',
		eyeColor: eyeColors[Math.floor(Math.random() * eyeColors.length)],
		skinTone: 'fair',
		breastSize: 'medium',
		bodyType: 'athletic',
		clothingState: 'clothed'
	}
}
