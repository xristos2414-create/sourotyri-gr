/** Κεφαλαία χωρίς τόνους, όπως γράφονται οι ελληνικοί τίτλοι. */
export default function greekCaps(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
}
