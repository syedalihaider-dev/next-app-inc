// Keep an em dash attached to the preceding word so headings never wrap onto a line starting with "—".
export const glueDashes = (text) => text.replace(/\s*—\s*/g, '⁠—​');
