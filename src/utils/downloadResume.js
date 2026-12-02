/**
 * Triggers a reliable client-side PDF download for the verified resume,
 * forcing a save dialog instead of opening inline in the browser PDF viewer.
 */
export async function handleResumeDownload(event, resumePath = '/Athul_Krishna_Resume.pdf') {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  try {
    const response = await fetch(resumePath, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Resume fetch failed with status ${response.status}`);
    }

    const contentType = response.headers.get('content-type') || '';
    const rawBlob = await response.blob();

    // Guard against SPA fallback returning index.html instead of PDF
    if (contentType.includes('text/html') || rawBlob.size < 1000) {
      throw new Error('Invalid PDF payload received');
    }

    const pdfBlob =
      rawBlob.type === 'application/pdf'
        ? rawBlob
        : new Blob([rawBlob], { type: 'application/pdf' });

    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = 'Athul_Krishna_Resume.pdf';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 2000);
  } catch {
    // Graceful fallback: let browser handle direct PDF link in a new tab
    window.open(resumePath, '_blank', 'noopener,noreferrer');
  }
}
