const maxBasenameLength = 100;

function filenamePart(value: string, limit: number) {
  const normalized = value.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}'’.-]+/gu, '-').replace(/^[.-]+/, '');
  return Array.from(normalized).slice(0, limit).join('').replace(/[.-]+$/, '');
}

export function defaultResumeTitle(name: string, date = new Date()) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const suffix = `-${year}-${month}-${day}`;
  const basename = filenamePart(name.toLowerCase(), maxBasenameLength - suffix.length) || 'resume';
  return `${basename}${suffix}`;
}

export function resumeFilename(title: string) {
  const basename = filenamePart(title.trim().replace(/\.pdf$/i, ''), maxBasenameLength);
  return `${basename || 'Resume'}.pdf`;
}
