/** "02-ItalyCasa-caricamento-massivo" -> "italycasa-caricamento-massivo" */
export function caseStudySlug(folder: string): string {
  return folder.replace(/^\d+-/, '').toLowerCase();
}
