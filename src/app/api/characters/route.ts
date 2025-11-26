/**
 * API routes for character management
 * GET /api/characters - Get all characters
 * POST /api/characters - Create a new character
 */
import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import CharacterSheetModel from '@/models/CharacterSheet'
import type { CharacterSheet } from '@/types/character'

// GET /api/characters - Get all characters
export async function GET(request: NextRequest) {
	try {
		await connectToDatabase()

		const { searchParams } = new URL(request.url)
		const limit = parseInt(searchParams.get('limit') || '50')
		const skip = parseInt(searchParams.get('skip') || '0')

		const characters = await CharacterSheetModel.find()
			.sort({ createdAt: -1 })
			.limit(limit)
			.skip(skip)
			.lean()

		const total = await CharacterSheetModel.countDocuments()

		return NextResponse.json(
			{
				success: true,
				data: characters,
				pagination: {
					total,
					limit,
					skip,
					hasMore: skip + limit < total
				}
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error fetching characters:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch characters'
			},
			{ status: 500 }
		)
	}
}

// POST /api/characters - Create a new character
export async function POST(request: NextRequest) {
	try {
		await connectToDatabase()

		const body = (await request.json()) as CharacterSheet

		const character = new CharacterSheetModel(body)
		await character.save()

		return NextResponse.json(
			{
				success: true,
				data: character
			},
			{ status: 201 }
		)
	} catch (error) {
		console.error('Error creating character:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to create character'
			},
			{ status: 500 }
		)
	}
}
