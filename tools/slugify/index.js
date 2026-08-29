/**
 * Turn arbitrary text into a URL-safe slug.
 *
 * This one is finished. It is here as the worked example: it shows the shape
 * every other tool in this repo should end up with — a single default export,
 * no dependencies, and a test file that reads as the specification.
 */
export default function slugify(input, { maxLength = 80 } = {}) {
  return String(input)
    .normalize('NFKD')                  // é -> e + combining accent
    .replace(/[̀-ͯ]/g, '')    // drop the combining marks
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, maxLength)
    .replace(/-+$/g, '');               // slicing can leave a trailing dash
}
