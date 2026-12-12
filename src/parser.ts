export interface Slide { title?: string; content: string; notes?: string; }

export function parseSlides(md: string): Slide[] {
  const parts = md.split(/^---$/m).map(s => s.trim()).filter(Boolean);
  return parts.map(part => {
    const slide: Slide = { content: part };
    // extract notes (after ???)
    const noteMatch = part.match(/\?\?\?\n([\s\S]*)$/);
    if (noteMatch) {
      slide.notes = noteMatch[1].trim();
      slide.content = part.replace(/\?\?\?\n[\s\S]*$/, "").trim();
    }
    const titleMatch = slide.content.match(/^#\s+(.+)$/m);
    if (titleMatch) slide.title = titleMatch[1];
    return slide;
  });
}