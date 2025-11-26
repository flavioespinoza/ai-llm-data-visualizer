/**
 * API routes for individual character management
 * GET /api/characters/[id] - Get a character by ID
 * PUT /api/characters/[id] - Update a character
 * DELETE /api/characters/[id] - Delete a character
 */
import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import CharacterSheetModel from '@/models/CharacterSheet'
import type { CharacterSheet } from '@/types/character'

type RouteParams = {
	params: Promise<{ id: string }>
}

// GET /api/characters/[id] - Get a character by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
	try {
		const { id } = await params
		await connectToDatabase()

		const character = await CharacterSheetModel.findById(id).lean()

		if (!character) {
			return NextResponse.json(
				{
					success: false,
					error: 'Character not found'
				},
				{ status: 404 }
			)
		}

		return NextResponse.json(
			{
				success: true,
				data: character
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error fetching character:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to fetch character'
			},
			{ status: 500 }
		)
	}
}

// PUT /api/characters/[id] - Update a character
export async function PUT(request: NextRequest, { params }: RouteParams) {
	try {
		const { id } = await params
		await connectToDatabase()

		const body = (await request.json()) as Partial<CharacterSheet>

		const character = await CharacterSheetModel.findByIdAndUpdate(
			id,
			{ ...body, updatedAt: new Date() },
			{ new: true, runValidators: true }
		).lean()

		if (!character) {
			return NextResponse.json(
				{
					success: false,
					error: 'Character not found'
				},
				{ status: 404 }
			)
		}

		return NextResponse.json(
			{
				success: true,
				data: character
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error updating character:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to update character'
			},
			{ status: 500 }
		)
	}
}

// DELETE /api/characters/[id] - Delete a character
export async function DELETE(request: NextRequest, { params }: RouteParams) {
	try {
		const { id } = await params
		await connectToDatabase()

		const character = await CharacterSheetModel.findByIdAndDelete(id).lean()

		if (!character) {
			return NextResponse.json(
				{
					success: false,
					error: 'Character not found'
				},
				{ status: 404 }
			)
		}

		return NextResponse.json(
			{
				success: true,
				message: 'Character deleted successfully'
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error deleting character:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Failed to delete character'
			},
			{ status: 500 }
		)
	}
}
