import { cn } from "@/lib/utils";

type IconProps = { className?: string };

export function ReactIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextJsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#FFFFFF"
        d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 0-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558c-1.323-1.956-2.412-3.556-2.42-3.556-.009 0-.011 1.601-.007 3.556l.007 3.556h-1.83V0h1.729zm4.971 7.035c.898 0 1.629.724 1.629 1.618 0 .895-.731 1.619-1.629 1.619-.897 0-1.628-.724-1.628-1.619 0-.894.731-1.618 1.628-1.618z"
      />
    </svg>
  );
}

export function ContentfulIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#FAE501"
        d="M11.5 2.5a5.5 5.5 0 0 0-5.2 7.3L2.6 14.5a5.5 5.5 0 1 0 8.9 6.4l3.7-4.7a5.5 5.5 0 1 0-3.7-13.7z"
      />
      <circle cx="7.2" cy="7.2" r="2.2" fill="#177BCB" />
      <circle cx="16.8" cy="7.2" r="2.2" fill="#177BCB" />
      <circle cx="12" cy="16.8" r="2.2" fill="#177BCB" />
    </svg>
  );
}

export function HtmlIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#E44D26" d="M4.5 2 3 4.2v15.6L12 22l9-2.2V4.2L19.5 2z" />
      <path fill="#F16529" d="M12 20.4V4.8l7.5-1.7v15.3z" />
      <path
        fill="#fff"
        d="M7.2 7.2h7.8l-.5 5.4H12l-.1 1.8 2.4.7.1-2.5h2.5l-.8 8.5L12 19.8l-3.9-1 .5-5.4h2.4l-.3 3.2 2.1.6V7.2z"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <rect width="24" height="24" rx="2" fill="#F7DF1E" />
      <path
        fill="#000"
        d="M15.3 17.1c-.6.7-1.2 1.2-2.5 1.2-1.3 0-2.1-.8-2.1-2v-4.6h1.9v4.3c0 .6.3 1 .9 1 .6 0 1-.3 1.3-.7l1.5 1.8zm-5.1-5.5H8.3v7.4H6.4V7.5h3.8v4.1z"
      />
    </svg>
  );
}

export function CssIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#1572B6" d="M4.5 2 3 4.2v15.6L12 22l9-2.2V4.2L19.5 2z" />
      <path fill="#33A9DC" d="M12 20.4V4.8l7.5-1.7v15.3z" />
      <path
        fill="#fff"
        d="M12 7.2h4.8l-.3 3.3H12v3.3h3.9l-.4 4.2L12 19.8l-3.5-.8-.2-2.4h1.9l.1 1.2 2 .5.1-2.3H8.4l-.5-5.4h6.1V7.2z"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <rect width="24" height="24" rx="2" fill="#3178C6" />
      <path
        fill="#fff"
        d="M13.5 16.8v1.4h-5V16.8h5zM9.8 10.2h1.7v6.6H9.8v-6.6zm3.1 0h3.4c1.2 0 2.1.3 2.7.9.6.6.9 1.4.9 2.4 0 1-.3 1.8-.9 2.4-.6.6-1.5.9-2.7.9h-1.7v-6.6zm1.7 5.3h1.5c.7 0 1.2-.2 1.6-.5.4-.4.6-.9.6-1.6 0-.7-.2-1.2-.6-1.6-.4-.3-.9-.5-1.6-.5h-1.5v4.2z"
      />
    </svg>
  );
}

export function NodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#339933"
        d="M12 1.5 2.5 6.8v10.4L12 22.5l9.5-5.3V6.8L12 1.5zm0 2.2 7.3 4.1-7.3 4.1-7.3-4.1 7.3-4.1zM4.8 8.9 11 12v7.3l-6.2-3.5V8.9zm14.4 0v7.9L13 20.3v-7.3l6.2-3.5z"
      />
    </svg>
  );
}

export function TailwindIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="#38BDF8" className={cn("size-5", className)} aria-hidden>
      <path d="M12 6c-2.4 0-3.9 1.2-4.5 3.6.9-1.2 2-1.65 3.3-1.35 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.4 3.5 7.1 3.5 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-2 1.65-3.3 1.35-1.2-.3-2.1-1.2-3.1-2.2C17.5 7.9 15.7 6 12 6zM4.5 12C2.1 12 .6 13.2 0 15.6c.9-1.2 2-1.65 3.3-1.35 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.4 3.5 7.1 3.5 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-2 1.65-3.3 1.35-1.2-.3-2.1-1.2-3.1-2.2C10 13.9 8.2 12 4.5 12z" />
    </svg>
  );
}

export function GitIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="#F05032" className={cn("size-5", className)} aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.905 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.686.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function GraphQLIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#E10098" d="M12 2 2.5 7.5v9L12 22l9.5-5.5v-9L12 2zm0 2.2 7.3 4.2v8.2L12 20.8l-7.3-4.2V8.4L12 4.2z" />
      <circle cx="12" cy="12" r="2.2" fill="#E10098" />
    </svg>
  );
}

export function VercelIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#FFFFFF" d="M12 2 2 20h20L12 2z" />
    </svg>
  );
}

export function ReduxIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#764ABC"
        d="M12 2.5c-1.2 0-2.2.4-3 1.1-.8.7-1.3 1.7-1.4 2.8h2.8c.1-.6.4-1.1.9-1.5.5-.4 1.1-.6 1.7-.6s1.2.2 1.7.6c.5.4.8.9.9 1.5h2.8c-.1-1.1-.6-2.1-1.4-2.8C14.2 2.9 13.2 2.5 12 2.5zm-5.5 5.2c-.9.5-1.6 1.3-2 2.3-.4 1-.4 2.1 0 3.1l2.4-1.4c-.2-.6-.2-1.2 0-1.8l-2.4-1.4c.2-.3.5-.6.8-.8zm11 0c.3.2.6.5.8.8l-2.4 1.4c.2.6.2 1.2 0 1.8l2.4 1.4c.4-1 .4-2.1 0-3.1-.4-1-1.1-1.8-2-2.3zM12 10.8c-1.5 0-2.7 1.2-2.7 2.7s1.2 2.7 2.7 2.7 2.7-1.2 2.7-2.7-1.2-2.7-2.7-2.7z"
      />
    </svg>
  );
}

export function DockerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#2496ED"
        d="M21.5 10.5h-1.2c-.1-.8-.3-1.5-.6-2.2l-1.3.6c.2.5.4 1 .5 1.6H14V9.2h3.4c-.1-.6-.3-1.1-.5-1.6l1.3-.6c.5 1 .8 2.1.9 3.2h1.4v1.3zm-3.5 0H14V9.2h4v1.3zm-5 0H9.2V9.2H13v1.3zM8 10.5H6.7V9.2H8v1.3zm-2.5 0H3.2V9.2H5.5v1.3zM2 11.8v1.2c0 2.2 1.8 4.5 5.5 4.5 4.3 0 7.9-2 9.5-5.7H2z"
      />
    </svg>
  );
}

export function AwsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#FF9900"
        d="M6.5 14.2c3.2 1.5 6.6 2.2 10 2.2 1.9 0 3.8-.2 5.6-.7l1 .9c-2.2 1.2-4.7 1.8-7.3 1.8-4.2 0-8.2-1.4-11.5-3.9l2.2-1.3zm-1.8-3.5 2.2-1.3c3.2 2 7 3.1 10.9 3.1 2.1 0 4.1-.4 6-.1l1 .9c-2.4.8-4.9 1.2-7.4 1.2-4.5 0-8.8-1.5-12.2-4.2l-.5-.6zm18.5-2.1-1.1 1c-3.4 2.9-7.8 4.5-12.3 4.5-3.5 0-6.9-.9-9.9-2.6L2 8.5C5.5 10.8 9.7 12 14 12c4.5 0 8.8-1.6 12.2-4.5z"
      />
    </svg>
  );
}

export function PostgresIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path
        fill="#4169E1"
        d="M12 2C8.5 2 6 4 6 7.2v9.6C6 20 8.5 22 12 22s6-2 6-5.2V7.2C18 4 15.5 2 12 2zm0 2c2.2 0 3.5 1 3.5 3.2v.3H8.5v-.3C8.5 5 9.8 4 12 4z"
      />
    </svg>
  );
}

export function NetlifyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5", className)} aria-hidden>
      <path fill="#00C7B7" d="M16.5 2 22 12l-5.5 10H8.5L3 12l5.5-10h8zM12 7.5 9.5 12 12 16.5 14.5 12 12 7.5z" />
    </svg>
  );
}
