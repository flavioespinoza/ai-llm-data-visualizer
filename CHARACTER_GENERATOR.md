# AI Anime Character Prompt Generator

A comprehensive TypeScript-based prompt generator for creating AI-generated anime video game characters. This tool generates detailed, structured prompts optimized for AI image generators like Venice AI, OpenArt, Midjourney, and Stable Diffusion.

## Overview

This application allows you to create detailed character reference sheets with 4 distinct poses by selecting from a comprehensive set of character attributes. The generated prompts are specifically optimized for anime-style character artwork.

## Features

- **Comprehensive Character Attributes**: Over 100+ combinations of physical characteristics
- **Type-Safe Implementation**: Fully typed with TypeScript for reliability
- **Persistent State Management**: Zustand-powered state with localStorage persistence
- **MongoDB Integration**: Save and load character configurations
- **RESTful API**: Full CRUD operations for character management
- **Responsive UI**: Built with React 19, Next.js 15, and Tailwind CSS 4
- **Export Options**: Copy prompts directly to clipboard
- **Validation**: Built-in prompt validation and statistics

## Tech Stack

- **Framework**: Next.js 15.2.3
- **React**: 19.0.0
- **TypeScript**: 5.3.3
- **Styling**: Tailwind CSS 4.0.15
- **State Management**: Zustand 4.4.0
- **Database**: MongoDB with Mongoose
- **Code Formatting**: Prettier 3.5.3

## Installation

1. **Install Dependencies**:
```bash
npm install
```

2. **Set up MongoDB**:
Create a `.env.local` file in the root directory:
```bash
MONGODB_URI=mongodb://localhost:27017/anime-character-generator
```

Or use MongoDB Atlas:
```bash
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

3. **Run the Development Server**:
```bash
npm run dev
```

4. **Access the Generator**:
Navigate to `http://localhost:3000/character-generator`

## Project Structure

```
src/
├── app/
│   ├── character-generator/    # Character generator page
│   │   └── page.tsx
│   └── api/
│       └── characters/          # API routes for CRUD operations
│           ├── route.ts
│           └── [id]/
│               └── route.ts
├── components/
│   └── character/               # Character-related components
│       ├── CharacterPromptGenerator.tsx
│       ├── CharacterAttributeForm.tsx
│       └── index.ts
├── lib/
│   ├── data/
│   │   └── character-attributes.ts  # Attribute options data
│   ├── store/
│   │   └── character-store.ts       # Zustand state management
│   ├── mongodb.ts                   # MongoDB connection utility
│   └── prompt-generator.ts          # Prompt generation logic
├── models/
│   └── CharacterSheet.ts            # Mongoose schema
└── types/
    └── character.ts                 # TypeScript type definitions
```

## Character Attributes

### Basic Information
- **Age Descriptor**: young, youthful, teenage, mature
- **Ethnicity**: 20+ options including mixed heritage support

### Hair
- **Length**: short, shoulder-length, long, waist-length, knee-length
- **Style**: straight, wavy, curly, spiky, braided, ponytail, bun, messy, twin-tails, bob-cut, pixie-cut
- **Color**: black, brown, blonde, white, silver, red, pink, blue, green, purple, orange, multicolor
- **Highlights**: brown, silver, white, pink, blue, gold, red, purple, green, none

### Face
- **Eye Shape**: round, almond-shaped, sharp, gentle, narrow, wide, upturned, downturned
- **Eye Color**: brown, blue, green, hazel, amber, grey, gold, red, violet, heterochromia
- **Skin Tone**: pale, fair, light, olive, tan, brown, dark, ebony

### Body
- **Body Type**: petite, slender, lithe, athletic, toned, muscular, curvy, voluptuous, stocky
- **Breast Size**: flat-chested, small, medium, large, huge

### Clothing
- **State**: naked, partially-clothed, clothed

## API Endpoints

### Get All Characters
```typescript
GET /api/characters?limit=50&skip=0
```

**Response**:
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 100,
    "limit": 50,
    "skip": 0,
    "hasMore": true
  }
}
```

### Get Character by ID
```typescript
GET /api/characters/[id]
```

### Create Character
```typescript
POST /api/characters
Content-Type: application/json

{
  "character": { ... },
  "poses": { ... },
  "style": { ... },
  "generatedPrompt": "..."
}
```

### Update Character
```typescript
PUT /api/characters/[id]
Content-Type: application/json

{
  "character": { ... }
}
```

### Delete Character
```typescript
DELETE /api/characters/[id]
```

## Usage Example

```typescript
import { CharacterPromptGenerator } from '@/components/character'
import { CHARACTER_ATTRIBUTE_OPTIONS } from '@/lib/data/character-attributes'
import { generateCharacterPrompt } from '@/lib/prompt-generator'
import { useCharacterStore } from '@/lib/store/character-store'

// In your component
const { currentCharacter, setCharacter } = useCharacterStore()

// Create a character
const myCharacter = {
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

setCharacter(myCharacter)

// Generate prompt
const prompt = generateCharacterPrompt(
  myCharacter,
  DEFAULT_POSES,
  DEFAULT_STYLE
)
```

## Generated Prompt Example

```
masterpiece, best quality, anime style, clean lineart, cel shading, reference sheet, character turnaround, full body, four distinct poses, a single beautiful young woman, Japanese and Mexican descent, long straight black hair with brown highlights, almond-shaped brown eyes, fair skin, athletic build, medium chest, completely naked, no clothing, no jewelry, anatomically correct.

Pose 1: Front view, standing, facing directly at the viewer, shoulders squared to the camera. Pose 2: Side view, standing, looking directly over her shoulder at the camera. Pose 3: Back view, standing, back completely towards the viewer, looking over her shoulder. Pose 4: Three-quarter view, standing, facing the camera with her right shoulder towards the viewer.

Background: simple, flat, light grey background, clean, no artifacts, no text, no shadows

Style Notes: sharp lines, vibrant but not overly saturated colors, avoid realism, stylized anime aesthetic.
```

## State Management

The application uses Zustand for state management with localStorage persistence:

```typescript
const {
  currentCharacter,      // Current character being edited
  currentPoses,          // Pose configuration
  currentStyle,          // Style configuration
  generatedPrompt,       // Generated prompt text
  savedCharacters,       // Saved character sheets
  setCharacter,          // Update character
  updateCharacterField,  // Update single field
  saveCharacterSheet,    // Save to localStorage
  loadCharacterSheet,    // Load from localStorage
} = useCharacterStore()
```

## Database Schema

### CharacterSheet Model
```typescript
{
  character: CharacterAttributes,
  poses: PoseConfiguration,
  style: StyleConfiguration,
  generatedPrompt?: string,
  createdAt: Date,
  updatedAt: Date
}
```

## Contributing

This is part of the larger AI LLM Data Visualizer project. When adding new features:

1. Add TypeScript types in `src/types/character.ts`
2. Update attribute options in `src/lib/data/character-attributes.ts`
3. Modify Mongoose schema in `src/models/CharacterSheet.ts` if needed
4. Update prompt generator logic in `src/lib/prompt-generator.ts`
5. Run `npm run format` to format code with Prettier

## Supported AI Image Generators

This prompt generator has been optimized for:
- **Venice AI**
- **OpenArt**
- **Midjourney**
- **Stable Diffusion**
- **DALL-E**

## License

Part of the ai-llm-data-visualizer project by Flavio Espinoza.

## Reference

See `character-attributes.json` for a complete JSON reference of all available attributes and their structure.
