import { getSiteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

type ResumeDownloadLinkProps = React.ComponentProps<"a"> & {
  children: React.ReactNode;
};

export function ResumeDownloadLink({
  children,
  className,
  ...props
}: ResumeDownloadLinkProps) {
  const site = getSiteConfig();

  if (!site.resumeUrl) return null;

  const downloadName = `${site.name.replace(/\s+/g, "-")}-Resume.pdf`;

  return (
    <a
      href={site.resumeUrl}
      download={downloadName}
      className={cn(className)}
      {...props}
    >
      {children}
    </a>
  );
}
