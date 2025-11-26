/**
 * Character attribute options data model
 * This file contains all available options for each character attribute
 */
import type {
	AgeDescriptor,
	BodyType,
	BreastSize,
	ClothingState,
	Ethnicity,
	EyeColor,
	EyeShape,
	HairColor,
	HairLength,
	HairStyle,
	HighlightColor,
	SkinTone
} from '@/types/character'

export interface AttributeOption<T> {
	value: T
	label: string
	description?: string
}

export interface CharacterAttributeOptions {
	ageDescriptors: AttributeOption<AgeDescriptor>[]
	ethnicities: AttributeOption<Ethnicity>[]
	hairLengths: AttributeOption<HairLength>[]
	hairStyles: AttributeOption<HairStyle>[]
	hairColors: AttributeOption<HairColor>[]
	highlightColors: AttributeOption<HighlightColor>[]
	eyeShapes: AttributeOption<EyeShape>[]
	eyeColors: AttributeOption<EyeColor>[]
	skinTones: AttributeOption<SkinTone>[]
	breastSizes: AttributeOption<BreastSize>[]
	bodyTypes: AttributeOption<BodyType>[]
	clothingStates: AttributeOption<ClothingState>[]
}

/**
 * Complete character attribute options
 */
export const CHARACTER_ATTRIBUTE_OPTIONS: CharacterAttributeOptions = {
	ageDescriptors: [
		{ value: 'young', label: 'Young', description: 'Early 20s appearance' },
		{
			value: 'youthful',
			label: 'Youthful',
			description: 'Late teens to early 20s'
		},
		{
			value: 'teenage',
			label: 'Teenage',
			description: 'Mid to late teens appearance'
		},
		{
			value: 'mature',
			label: 'Mature',
			description: 'Late 20s to early 30s appearance'
		}
	],

	ethnicities: [
		{ value: 'Japanese', label: 'Japanese' },
		{ value: 'Mexican', label: 'Mexican' },
		{ value: 'Swedish', label: 'Swedish' },
		{ value: 'Nigerian', label: 'Nigerian' },
		{ value: 'German', label: 'German' },
		{ value: 'Irish', label: 'Irish' },
		{ value: 'Korean', label: 'Korean' },
		{ value: 'Egyptian', label: 'Egyptian' },
		{ value: 'French', label: 'French' },
		{ value: 'Brazilian', label: 'Brazilian' },
		{ value: 'Chinese', label: 'Chinese' },
		{ value: 'Indian', label: 'Indian' },
		{ value: 'Italian', label: 'Italian' },
		{ value: 'Spanish', label: 'Spanish' },
		{ value: 'Russian', label: 'Russian' },
		{ value: 'Thai', label: 'Thai' },
		{ value: 'Vietnamese', label: 'Vietnamese' },
		{ value: 'Filipino', label: 'Filipino' },
		{ value: 'Greek', label: 'Greek' },
		{ value: 'Turkish', label: 'Turkish' }
	],

	hairLengths: [
		{ value: 'short', label: 'Short', description: 'Above ears' },
		{
			value: 'shoulder-length',
			label: 'Shoulder Length',
			description: 'To shoulders'
		},
		{ value: 'long', label: 'Long', description: 'Past shoulders' },
		{ value: 'waist-length', label: 'Waist Length', description: 'To waist' },
		{ value: 'knee-length', label: 'Knee Length', description: 'To knees' }
	],

	hairStyles: [
		{ value: 'straight', label: 'Straight', description: 'Straight flowing hair' },
		{ value: 'wavy', label: 'Wavy', description: 'Gentle waves' },
		{ value: 'curly', label: 'Curly', description: 'Tight curls or ringlets' },
		{ value: 'spiky', label: 'Spiky', description: 'Sharp, spiky style' },
		{ value: 'braided', label: 'Braided', description: 'Braided style' },
		{ value: 'ponytail', label: 'Ponytail', description: 'Hair in ponytail' },
		{ value: 'bun', label: 'Bun', description: 'Hair in bun' },
		{ value: 'messy', label: 'Messy', description: 'Tousled, messy style' },
		{ value: 'twin-tails', label: 'Twin Tails', description: 'Two ponytails' },
		{ value: 'bob-cut', label: 'Bob Cut', description: 'Classic bob haircut' },
		{ value: 'pixie-cut', label: 'Pixie Cut', description: 'Short pixie style' }
	],

	hairColors: [
		{ value: 'black', label: 'Black' },
		{ value: 'brown', label: 'Brown' },
		{ value: 'blonde', label: 'Blonde' },
		{ value: 'white', label: 'White' },
		{ value: 'silver', label: 'Silver' },
		{ value: 'red', label: 'Red' },
		{ value: 'pink', label: 'Pink' },
		{ value: 'blue', label: 'Blue' },
		{ value: 'green', label: 'Green' },
		{ value: 'purple', label: 'Purple' },
		{ value: 'orange', label: 'Orange' },
		{ value: 'multicolor', label: 'Multicolor' }
	],

	highlightColors: [
		{ value: 'none', label: 'None', description: 'No highlights' },
		{ value: 'brown', label: 'Brown' },
		{ value: 'silver', label: 'Silver' },
		{ value: 'white', label: 'White' },
		{ value: 'pink', label: 'Pink' },
		{ value: 'blue', label: 'Blue' },
		{ value: 'gold', label: 'Gold' },
		{ value: 'red', label: 'Red' },
		{ value: 'purple', label: 'Purple' },
		{ value: 'green', label: 'Green' }
	],

	eyeShapes: [
		{ value: 'round', label: 'Round', description: 'Large round eyes' },
		{
			value: 'almond-shaped',
			label: 'Almond',
			description: 'Almond-shaped eyes'
		},
		{ value: 'sharp', label: 'Sharp', description: 'Sharp, angular eyes' },
		{ value: 'gentle', label: 'Gentle', description: 'Soft, gentle eyes' },
		{ value: 'narrow', label: 'Narrow', description: 'Narrow eyes' },
		{ value: 'wide', label: 'Wide', description: 'Wide eyes' },
		{ value: 'upturned', label: 'Upturned', description: 'Upturned corners' },
		{
			value: 'downturned',
			label: 'Downturned',
			description: 'Downturned corners'
		}
	],

	eyeColors: [
		{ value: 'brown', label: 'Brown' },
		{ value: 'blue', label: 'Blue' },
		{ value: 'green', label: 'Green' },
		{ value: 'hazel', label: 'Hazel' },
		{ value: 'amber', label: 'Amber' },
		{ value: 'grey', label: 'Grey' },
		{ value: 'gold', label: 'Gold' },
		{ value: 'red', label: 'Red' },
		{ value: 'violet', label: 'Violet' },
		{
			value: 'heterochromia',
			label: 'Heterochromia',
			description: 'Different colored eyes'
		}
	],

	skinTones: [
		{ value: 'pale', label: 'Pale', description: 'Very light skin' },
		{ value: 'fair', label: 'Fair', description: 'Light skin' },
		{ value: 'light', label: 'Light', description: 'Light skin tone' },
		{ value: 'olive', label: 'Olive', description: 'Olive skin tone' },
		{ value: 'tan', label: 'Tan', description: 'Tanned skin' },
		{ value: 'brown', label: 'Brown', description: 'Brown skin' },
		{ value: 'dark', label: 'Dark', description: 'Dark skin' },
		{ value: 'ebony', label: 'Ebony', description: 'Deep dark skin' }
	],

	breastSizes: [
		{ value: 'flat-chested', label: 'Flat', description: 'Flat chest' },
		{ value: 'small', label: 'Small', description: 'Small chest' },
		{ value: 'medium', label: 'Medium', description: 'Medium chest' },
		{ value: 'large', label: 'Large', description: 'Large chest' },
		{ value: 'huge', label: 'Huge', description: 'Very large chest' }
	],

	bodyTypes: [
		{ value: 'petite', label: 'Petite', description: 'Small, delicate frame' },
		{
			value: 'slender',
			label: 'Slender',
			description: 'Slim, slender build'
		},
		{ value: 'lithe', label: 'Lithe', description: 'Graceful, flexible build' },
		{ value: 'athletic', label: 'Athletic', description: 'Fit, athletic build' },
		{ value: 'toned', label: 'Toned', description: 'Toned and fit' },
		{
			value: 'muscular',
			label: 'Muscular',
			description: 'Well-defined muscles'
		},
		{ value: 'curvy', label: 'Curvy', description: 'Curvy figure' },
		{
			value: 'voluptuous',
			label: 'Voluptuous',
			description: 'Full-figured, curvy'
		},
		{ value: 'stocky', label: 'Stocky', description: 'Solid, sturdy build' }
	],

	clothingStates: [
		{
			value: 'naked',
			label: 'Naked',
			description: 'Completely naked, no clothing'
		},
		{
			value: 'partially-clothed',
			label: 'Partially Clothed',
			description: 'Some clothing'
		},
		{ value: 'clothed', label: 'Clothed', description: 'Fully clothed' }
	]
}

/**
 * Helper function to get all values of a specific attribute type
 */
export function getAttributeValues<T>(attribute: keyof CharacterAttributeOptions): T[] {
	return CHARACTER_ATTRIBUTE_OPTIONS[attribute].map((option) => option.value) as T[]
}

/**
 * Helper function to get label for a specific attribute value
 */
export function getAttributeLabel<T>(attribute: keyof CharacterAttributeOptions, value: T): string {
	const option = CHARACTER_ATTRIBUTE_OPTIONS[attribute].find((opt) => opt.value === value)
	return option?.label || String(value)
}

/**
 * Export as JSON-compatible object for external use
 */
export const CHARACTER_ATTRIBUTES_JSON = {
	ageDescriptors: CHARACTER_ATTRIBUTE_OPTIONS.ageDescriptors.map((o) => o.value),
	ethnicities: CHARACTER_ATTRIBUTE_OPTIONS.ethnicities.map((o) => o.value),
	hairLengths: CHARACTER_ATTRIBUTE_OPTIONS.hairLengths.map((o) => o.value),
	hairStyles: CHARACTER_ATTRIBUTE_OPTIONS.hairStyles.map((o) => o.value),
	hairColors: CHARACTER_ATTRIBUTE_OPTIONS.hairColors.map((o) => o.value),
	highlightColors: CHARACTER_ATTRIBUTE_OPTIONS.highlightColors.map((o) => o.value),
	eyeShapes: CHARACTER_ATTRIBUTE_OPTIONS.eyeShapes.map((o) => o.value),
	eyeColors: CHARACTER_ATTRIBUTE_OPTIONS.eyeColors.map((o) => o.value),
	skinTones: CHARACTER_ATTRIBUTE_OPTIONS.skinTones.map((o) => o.value),
	breastSizes: CHARACTER_ATTRIBUTE_OPTIONS.breastSizes.map((o) => o.value),
	bodyTypes: CHARACTER_ATTRIBUTE_OPTIONS.bodyTypes.map((o) => o.value),
	clothingStates: CHARACTER_ATTRIBUTE_OPTIONS.clothingStates.map((o) => o.value)
}
