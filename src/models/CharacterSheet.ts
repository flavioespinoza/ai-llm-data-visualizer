/**
 * Mongoose schema for Character Sheet
 */
import type { CharacterSheet } from '@/types/character'
import mongoose, { Document, Model, Schema } from 'mongoose'

// Extend CharacterSheet with Document for Mongoose
export interface CharacterSheetDocument extends Omit<CharacterSheet, 'id'>, Document {}

const PoseDefinitionSchema = new Schema(
	{
		type: {
			type: String,
			enum: ['front', 'side', 'back', 'three-quarter'],
			required: true
		},
		description: {
			type: String,
			required: true
		},
		viewDirection: {
			type: String,
			required: true
		}
	},
	{ _id: false }
)

const PoseConfigurationSchema = new Schema(
	{
		pose1: {
			type: PoseDefinitionSchema,
			required: true
		},
		pose2: {
			type: PoseDefinitionSchema,
			required: true
		},
		pose3: {
			type: PoseDefinitionSchema,
			required: true
		},
		pose4: {
			type: PoseDefinitionSchema,
			required: true
		}
	},
	{ _id: false }
)

const BackgroundStyleSchema = new Schema(
	{
		type: {
			type: String,
			required: true
		},
		color: {
			type: String,
			required: true
		},
		description: {
			type: String,
			required: true
		}
	},
	{ _id: false }
)

const StyleConfigurationSchema = new Schema(
	{
		quality: {
			type: [String],
			required: true
		},
		artStyle: {
			type: [String],
			required: true
		},
		background: {
			type: BackgroundStyleSchema,
			required: true
		},
		styleNotes: {
			type: [String],
			required: true
		}
	},
	{ _id: false }
)

const CharacterAttributesSchema = new Schema(
	{
		name: {
			type: String,
			required: false
		},
		ageDescriptor: {
			type: String,
			enum: ['young', 'mature', 'teenage', 'youthful'],
			required: true
		},
		ethnicity1: {
			type: String,
			required: true
		},
		ethnicity2: {
			type: String,
			required: false
		},
		hairLength: {
			type: String,
			enum: ['short', 'long', 'shoulder-length', 'waist-length', 'knee-length'],
			required: true
		},
		hairStyle: {
			type: String,
			enum: [
				'straight',
				'wavy',
				'curly',
				'spiky',
				'braided',
				'ponytail',
				'bun',
				'messy',
				'twin-tails',
				'bob-cut',
				'pixie-cut'
			],
			required: true
		},
		hairColor: {
			type: String,
			enum: [
				'black',
				'silver',
				'blonde',
				'pink',
				'blue',
				'green',
				'red',
				'purple',
				'white',
				'orange',
				'brown',
				'multicolor'
			],
			required: true
		},
		hairHighlightColor: {
			type: String,
			enum: ['brown', 'silver', 'white', 'pink', 'blue', 'gold', 'red', 'purple', 'green', 'none'],
			required: true
		},
		eyeShape: {
			type: String,
			enum: [
				'round',
				'almond-shaped',
				'sharp',
				'gentle',
				'narrow',
				'wide',
				'upturned',
				'downturned'
			],
			required: true
		},
		eyeColor: {
			type: String,
			enum: [
				'brown',
				'blue',
				'green',
				'hazel',
				'amber',
				'grey',
				'red',
				'violet',
				'gold',
				'heterochromia'
			],
			required: true
		},
		skinTone: {
			type: String,
			enum: ['pale', 'fair', 'light', 'olive', 'tan', 'brown', 'dark', 'ebony'],
			required: true
		},
		breastSize: {
			type: String,
			enum: ['flat-chested', 'small', 'medium', 'large', 'huge'],
			required: true
		},
		bodyType: {
			type: String,
			enum: [
				'slender',
				'athletic',
				'curvy',
				'muscular',
				'petite',
				'lithe',
				'voluptuous',
				'toned',
				'stocky'
			],
			required: true
		},
		clothingState: {
			type: String,
			enum: ['naked', 'clothed', 'partially-clothed'],
			required: true
		},
		additionalFeatures: {
			type: [String],
			required: false
		}
	},
	{ _id: false }
)

const CharacterSheetSchema = new Schema<CharacterSheetDocument>(
	{
		character: {
			type: CharacterAttributesSchema,
			required: true
		},
		poses: {
			type: PoseConfigurationSchema,
			required: true
		},
		style: {
			type: StyleConfigurationSchema,
			required: true
		},
		generatedPrompt: {
			type: String,
			required: false
		}
	},
	{
		timestamps: true
	}
)

// Indexes for better query performance
CharacterSheetSchema.index({ createdAt: -1 })
CharacterSheetSchema.index({ 'character.name': 1 })

// Model
export const CharacterSheetModel: Model<CharacterSheetDocument> =
	mongoose.models.CharacterSheet ||
	mongoose.model<CharacterSheetDocument>('CharacterSheet', CharacterSheetSchema)

export default CharacterSheetModel
