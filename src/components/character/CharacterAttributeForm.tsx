'use client'

/**
 * Character Attribute Form Component
 */
import { CHARACTER_ATTRIBUTE_OPTIONS } from '@/lib/data/character-attributes'
import { useCharacterStore } from '@/lib/store/character-store'
import type { CharacterAttributes } from '@/types/character'

interface CharacterAttributeFormProps {
	character: CharacterAttributes
}

export function CharacterAttributeForm({ character }: CharacterAttributeFormProps) {
	const { updateCharacterField } = useCharacterStore()

	return (
		<div className="space-y-6">
			{/* Basic Info */}
			<div className="space-y-4">
				<h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
					Basic Information
				</h3>

				<div className="space-y-2">
					<label className="text-sm font-medium">Age Descriptor</label>
					<select
						value={character.ageDescriptor}
						onChange={(e) =>
							updateCharacterField(
								'ageDescriptor',
								e.target.value as CharacterAttributes['ageDescriptor']
							)
						}
						className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
					>
						{CHARACTER_ATTRIBUTE_OPTIONS.ageDescriptors.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
								{option.description ? ` - ${option.description}` : ''}
							</option>
						))}
					</select>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium">Primary Ethnicity</label>
					<select
						value={character.ethnicity1}
						onChange={(e) =>
							updateCharacterField(
								'ethnicity1',
								e.target.value as CharacterAttributes['ethnicity1']
							)
						}
						className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
					>
						{CHARACTER_ATTRIBUTE_OPTIONS.ethnicities.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</div>

				<div className="space-y-2">
					<label className="text-sm font-medium">Secondary Ethnicity (Optional)</label>
					<select
						value={character.ethnicity2 || ''}
						onChange={(e) =>
							updateCharacterField(
								'ethnicity2',
								e.target.value ? (e.target.value as CharacterAttributes['ethnicity2']) : undefined
							)
						}
						className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
					>
						<option value="">None</option>
						{CHARACTER_ATTRIBUTE_OPTIONS.ethnicities.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				</div>
			</div>

			{/* Hair */}
			<div className="space-y-4">
				<h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
					Hair
				</h3>

				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-2">
						<label className="text-sm font-medium">Length</label>
						<select
							value={character.hairLength}
							onChange={(e) =>
								updateCharacterField(
									'hairLength',
									e.target.value as CharacterAttributes['hairLength']
								)
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.hairLengths.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Style</label>
						<select
							value={character.hairStyle}
							onChange={(e) =>
								updateCharacterField(
									'hairStyle',
									e.target.value as CharacterAttributes['hairStyle']
								)
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.hairStyles.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Color</label>
						<select
							value={character.hairColor}
							onChange={(e) =>
								updateCharacterField(
									'hairColor',
									e.target.value as CharacterAttributes['hairColor']
								)
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.hairColors.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Highlights</label>
						<select
							value={character.hairHighlightColor}
							onChange={(e) =>
								updateCharacterField(
									'hairHighlightColor',
									e.target.value as CharacterAttributes['hairHighlightColor']
								)
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.highlightColors.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Face */}
			<div className="space-y-4">
				<h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
					Face
				</h3>

				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-2">
						<label className="text-sm font-medium">Eye Shape</label>
						<select
							value={character.eyeShape}
							onChange={(e) =>
								updateCharacterField('eyeShape', e.target.value as CharacterAttributes['eyeShape'])
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.eyeShapes.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Eye Color</label>
						<select
							value={character.eyeColor}
							onChange={(e) =>
								updateCharacterField('eyeColor', e.target.value as CharacterAttributes['eyeColor'])
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.eyeColors.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Skin Tone</label>
						<select
							value={character.skinTone}
							onChange={(e) =>
								updateCharacterField('skinTone', e.target.value as CharacterAttributes['skinTone'])
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.skinTones.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Body */}
			<div className="space-y-4">
				<h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
					Body
				</h3>

				<div className="grid gap-4 sm:grid-cols-2">
					<div className="space-y-2">
						<label className="text-sm font-medium">Body Type</label>
						<select
							value={character.bodyType}
							onChange={(e) =>
								updateCharacterField('bodyType', e.target.value as CharacterAttributes['bodyType'])
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.bodyTypes.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="space-y-2">
						<label className="text-sm font-medium">Breast Size</label>
						<select
							value={character.breastSize}
							onChange={(e) =>
								updateCharacterField(
									'breastSize',
									e.target.value as CharacterAttributes['breastSize']
								)
							}
							className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
						>
							{CHARACTER_ATTRIBUTE_OPTIONS.breastSizes.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* Clothing */}
			<div className="space-y-4">
				<h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
					Clothing
				</h3>

				<div className="space-y-2">
					<label className="text-sm font-medium">Clothing State</label>
					<select
						value={character.clothingState}
						onChange={(e) =>
							updateCharacterField(
								'clothingState',
								e.target.value as CharacterAttributes['clothingState']
							)
						}
						className="border-input bg-background ring-offset-background focus:ring-ring w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none"
					>
						{CHARACTER_ATTRIBUTE_OPTIONS.clothingStates.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
								{option.description ? ` - ${option.description}` : ''}
							</option>
						))}
					</select>
				</div>
			</div>
		</div>
	)
}
