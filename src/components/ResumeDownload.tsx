type ResumeDownloadProps = {
  className?: string;
  label?: string;
};

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
  </svg>
);

const ResumeDownload = ({ className = '', label = 'Download CV' }: ResumeDownloadProps) => (
  <a
    className={`resume-download ${className}`.trim()}
    href="/CV_Jean.pdf"
    download="Jean-Petit-BIKIM-CV.pdf"
    type="application/pdf"
    aria-label={`${label} (PDF)`}
  >
    <DownloadIcon />
    <span>{label}</span>
  </a>
);

export default ResumeDownload;
