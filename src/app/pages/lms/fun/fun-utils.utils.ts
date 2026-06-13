export function saveAsPDF() {
  window.print();
}

export function sendByEmail(content: string, email: string) {
  const subject = 'Student Fun Zone content';
  const body = encodeURIComponent(content);
  window.location.href =
    `mailto:${email}?subject=${subject}&body=${body}`;
}

