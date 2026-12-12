import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import { siteConfig } from "@/site.config";
import { collectionDateSort } from "@/utils/date";

export const GET = async () => {
	const notes = (await getCollection("note")).sort(collectionDateSort);

	return rss({
		title: `${siteConfig.title} — Notes`,
		description: siteConfig.description,
		site: import.meta.env.SITE,
		items: notes.map((note) => ({
			title: note.data.title,
			...(note.data.description ? { description: note.data.description } : {}),
			pubDate: note.data.publishDate,
			link: `notes/${note.id}/`,
		})),
	});
};
