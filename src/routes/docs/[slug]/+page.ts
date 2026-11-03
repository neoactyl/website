import { error } from "@sveltejs/kit";

import { docs, getDoc, renderDoc } from "#lib/docs";
import type { EntryGenerator, PageLoad } from "./$types";

export const entries: EntryGenerator = () =>
  docs.map((doc) => ({ slug: doc.slug }));

export const load: PageLoad = ({ params }) => {
  const doc = getDoc(params.slug);

  if (!doc) {
    error(404, "Documentation page not found");
  }

  const index = docs.findIndex((item) => item.slug === doc.slug);
  const { html, toc } = renderDoc(doc);

  return {
    doc: {
      slug: doc.slug,
      title: doc.title,
      description: doc.description,
    },
    html,
    toc,
    prev: index > 0 ? { slug: docs[index - 1].slug, title: docs[index - 1].title } : null,
    next:
      index < docs.length - 1
        ? { slug: docs[index + 1].slug, title: docs[index + 1].title }
        : null,
  };
};
