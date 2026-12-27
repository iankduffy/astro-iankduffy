import type { PortableTextBlock, Slug } from 'sanity';
import { sanityClient } from 'sanity:client';

export interface Note {
	_createdAt: string;
	_id: string;
	_rev: string;
	_type: string;
	_updatedAt: string;
	title: string;
	slug: Slug;
	description?: string;
	content: PortableTextBlock[];
	publishedDate: string;
	noteTags: string[] | null;
}

export const getAllNotesSlug = async (): Promise<
	{ params: { slug: string } }[]
> => {
	const notesSlugs = await sanityClient.fetch(
		`*[_type == "notes" && defined(slug.current)]{"params": {"slug": slug.current}}`,
	);
	return notesSlugs;
};

export const allNotesQuery = `*[_type == "notes"] {
  ...,
  'noteTags': tags[]->tagName
} | order(publishedDate desc)`;

export const getAllNotes = async (): Promise<Note[]> => {
	const notes = await sanityClient.fetch(allNotesQuery);
	return notes;
};

export const latestNotesQuery = `*[_type == "notes"] | order(publishedDate desc) [0...$limit] {
  ...,
  'noteTags': tags[]->tagName
}`;

export const getLatestNotes = async (limit = 3): Promise<Note[]> => {
	const notes = await sanityClient.fetch(latestNotesQuery, { limit });
	return notes;
};

export const noteFromSlugQuery = `*[_type == "notes" && slug.current == $slug][0] {
  ...,
  'noteTags': tags[]->tagName
}`;

export const getNoteFromSlug = async (slug: string): Promise<Note | null> => {
	const note = await sanityClient.fetch(noteFromSlugQuery, { slug });
	return note;
};
