/**
 * Returns the path to the source MDX file in the repository for a given docs page.
 *
 * Component and block pages live in the antares package; all other pages live under the
 * site content directory.
 *
 * @param page - Docs page with slugs and path
 * @param page.slugs - URL slug segments (first segment determines the category)
 * @param page.path - Relative file path of the page
 * @returns Repository-relative path to the MDX source file
 */
export function getGithubPath(page: { slugs: string[]; path: string }): string {
  // Guidance pages are component folders published under their own section.
  if (page.slugs[0] === 'components' || page.slugs[0] === 'guidance') {
    return `packages/@godaddy/antares/components/${page.slugs.slice(1).join('/')}/README.mdx`;
  }
  if (page.slugs[0] === 'blocks') {
    return ['packages/@godaddy/antares/blocks', ...page.slugs.slice(1), 'README.mdx'].join('/');
  }
  return `apps/site/content/docs/${page.path}`;
}
