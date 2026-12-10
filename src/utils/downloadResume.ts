import { PORTFOLIO_DATA } from '../data/portfolioData';

export async function downloadResumePdf(): Promise<boolean> {
  const resumeUrl = PORTFOLIO_DATA.profile.resumeUrl;
  const fileName = PORTFOLIO_DATA.profile.resumeFileName;

  const response = await fetch(resumeUrl, {
    method: 'GET',
    cache: 'no-store',
    headers: {
      Accept: 'application/pdf',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch resume PDF (HTTP ${response.status})`);
  }

  const buffer = await response.arrayBuffer();
  const headerBytes = new Uint8Array(buffer.slice(0, 5));
  const headerText = String.fromCharCode(...headerBytes);

  if (!headerText.startsWith('%PDF-')) {
    throw new Error('Server response is not a valid PDF file.');
  }

  const pdfBlob = new Blob([buffer], { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(pdfBlob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = fileName;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 1500);

  return true;
}
