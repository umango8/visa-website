import React, { type SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;
type ColoredIconProps = IconProps & { color?: string };

export function LogoIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={41} height={22} fill="none" viewBox="0 0 41 22" {...props}>
      <path
        fill="#676260"
        d="M17.55 5.09A9.2 9.2 0 1 0 19.7 11V9.6h-8.5V13h4.32a5.4 5.4 0 1 1-.88-5.47l2.91-2.44Z"
      />
      <path
        fill="#676260"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23 1.8h9.8a6 6 0 0 1 0 12h-6v6.4H23V1.8Zm3.8 3.6v4.8h5.8a2.4 2.4 0 0 0 0-4.8h-5.8Z"
      />
    </svg>
  );
}

export function HeroLogoIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={1874} height={222} fill="none" viewBox="0 0 1874 222" {...props}>
      <text
        x="937"
        y="174"
        fill="#fff"
        textAnchor="middle"
        fontFamily="PPNeueMontreal, system-ui, sans-serif"
        fontSize="164"
        fontWeight="500"
        letterSpacing="-4"
      >
        GlobalPath Visa Center
      </text>
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} fill="none" viewBox="0 0 14 13" {...props}>
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="M1.705 7.036h9.984" />
      <path stroke="#232323" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m6.928 1.457 5.55 5.55-5.55 5.124" />
    </svg>
  );
}

export function ArrowSmallIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={10} height={10} fill="none" viewBox="0 0 10 10" {...props}>
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="M1.664 5.178h6.278" />
      <path stroke="#232323" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m4.95 1.668 3.49 3.49L4.95 8.38" />
    </svg>
  );
}

export function ArrowSelectIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={11} height={10} fill="none" viewBox="0 0 11 10" {...props}>
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="M1.664 5.19h7.5" />
      <path stroke="#232323" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m5.984 1 4.17 4.169-4.17 3.848" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={10} height={6} fill="none" viewBox="0 0 10 6" {...props}>
      <path stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m1 1 4 4 4-4" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={19} height={14} fill="none" viewBox="0 0 19 14" {...props}>
      <rect width={16.5} height={11.5} x={1.25} y={1.25} stroke="#746D5F" strokeWidth={1.5} rx={1.25} />
      <path stroke="#746D5F" strokeLinecap="round" strokeWidth={1.5} d="m1.79 1.79 7.754 5.73 7.677-5.733" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={30} height={30} fill="none" viewBox="0 0 30 30" {...props}>
      <rect width={28.5} height={28.5} x={0.75} y={0.75} stroke="#746D5F" strokeWidth={1.5} rx={14.25} />
      <path stroke="#746D5F" strokeLinecap="round" strokeWidth={1.5} d="M14.398 10.8v5.4M18.598 18l-4.2-1.8" />
    </svg>
  );
}

export function ClockLargeIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} fill="none" viewBox="0 0 50 50" {...props}>
      <rect width={48.5} height={48.5} x={0.75} y={0.75} stroke="#232323" strokeWidth={1.5} rx={24.25} />
      <rect width={38.5} height={38.5} x={5.75} y={5.75} stroke="#232323" strokeDasharray="1 23" strokeWidth={1.5} rx={19.25} />
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="M24 18v9M31 30l-7-3" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={6} height={6} fill="none" viewBox="0 0 6 6" {...props}>
      <path stroke="#2C2C2C" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M1 3.133 2.4 5 5 1" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={11} height={11} fill="none" viewBox="0 0 11 11" {...props}>
      <g stroke="#fff" strokeLinecap="round" strokeWidth={1.5} opacity={0.6}>
        <path d="M1.348 5.281h8M5.348 9.281v-8" />
      </g>
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={34} height={34} fill="none" viewBox="0 0 34 34" {...props}>
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="m25.5 8.5-17 17M8.5 8.5l17 17" />
    </svg>
  );
}

export function ClearIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} fill="none" viewBox="0 0 12 12" {...props}>
      <path stroke="#232323" strokeLinecap="round" strokeWidth={1.5} d="M9 3 3 9M3 3l6 6" />
    </svg>
  );
}

export function PlaneIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} fill="none" viewBox="0 0 50 50" {...props}>
      <g stroke="#fff" strokeWidth={1.5} clipPath="url(#plane_svg__a)">
        <path d="M34.74 22.34c-1.263-.202-3.28-.335-5.094-.345h-.494l-3.43-4.577-3.656-4.888-.225-.3h-2.979l.423 1.033.09.22c.173.44 1.083 2.869 1.954 5.205.436 1.169.86 2.31 1.175 3.16l.19.51-.16.017c-1.177.111-3.026.326-3.688.445l-1.288-1.297-.002-.001-1.568-1.568-.22-.22H12.95l.331.988.754 2.25.673 2.013-.673 2.012-.754 2.25-.33.988h2.815l.22-.216 1.568-1.548.003-.003 1.288-1.288c.808.143 1.948.282 3.854.464l-.248.66a13885.23 13885.23 0 0 1-3.118 8.318l-.046.11-.432 1.038H21.84l.226-.3 3.655-4.877 3.43-4.577h.45c1.113 0 2.805-.083 3.752-.166h.006c1.41-.136 2.58-.364 3.451-.694.828-.313 1.6-.801 1.84-1.6l.003-.014.004-.014c.04-.158.085-.34.085-.54 0-.207-.046-.386-.088-.539l-.004-.013-.004-.012c-.207-.659-.793-1.096-1.416-1.39-.649-.307-1.497-.535-2.49-.694Z" />
        <rect width={48.5} height={48.5} x={0.75} y={0.75} rx={24.25} />
      </g>
      <defs>
        <clipPath id="plane_svg__a">
          <path fill="#fff" d="M50 0v50H0V0z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={50} height={50} fill="none" viewBox="0 0 50 50" {...props}>
      <rect width={48.5} height={48.5} x={0.75} y={0.75} stroke="#232323" strokeWidth={1.5} rx={24.25} />
      <path
        stroke="#232323"
        strokeLinecap="round"
        strokeWidth={1.5}
        d="M1 24.852h47.79M24.898 48.746V.957M23.46 1.281v0C10.77 11.931 9.114 30.854 19.764 43.546l4.5 5.362M26.266 1.281v0c12.692 10.65 14.347 29.573 3.697 42.265l-4.5 5.362"
      />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={21} height={18} fill="none" viewBox="0 0 21 18" {...props}>
      <path
        fill="#676260"
        d="M12.459 9.992C12.459 5.216 14.731 1.469 21 0v4.04c-2.9.809-4.153 2.205-4.075 5.952H21V18h-8.541V9.992ZM0 18V9.992C0 5.216 2.272 1.469 8.541 0v4.04c-2.9.809-4.153 2.205-4.075 5.952h4.075V18H0Z"
        opacity={0.2}
      />
    </svg>
  );
}

export function ChipsaIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={40} height={15} fill="none" viewBox="0 0 40 15" {...props}>
      <path
        fill="#fff"
        d="M40 7.14c0-6.733-9.383-11.262-19.622-1.53-3.046 0-6.5-5.61-12.324-5.61C3.191 0 0 3.218 0 7.146c0 7.06 10.324 11.675 21.122 0 7.435-8.038 13.713-7.08 16.7-3.643C34.986.468 29.209.261 21.918 9.496c2.33 1.378 5.62 4.79 10.035 4.79 4.862 0 8.047-3.218 8.047-7.146Z"
      />
    </svg>
  );
}

export function TelegramIcon({ color = '#fff', ...props }: ColoredIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={15} height={13} fill="none" viewBox="0 0 15 13" {...props}>
      <path
        fill={color}
        fillRule="evenodd"
        d="M14.993.883C15.11-.43 13.721.11 13.721.11c-1.024.425-2.081.855-3.149 1.291C7.26 2.751 3.839 4.148.924 5.521c-1.58.58-.655 1.16-.655 1.16l2.505.773c1.157.348 1.773-.04 1.773-.04l5.397-3.67c1.927-1.315 1.464-.232 1.002.231L6.899 7.84c-.617.541-.309 1.005-.039 1.237.765.675 2.646 1.909 3.467 2.448.214.14.356.233.388.257.192.155 1.233.85 1.927.696.694-.155.771-1.044.771-1.044l.925-6.068c.139-1.053.298-2.065.425-2.874.12-.764.212-1.346.23-1.609Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={15} height={16} fill="none" viewBox="0 0 15 16" {...props}>
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M0 4.318A4.322 4.322 0 0 1 4.318 0h6.364A4.322 4.322 0 0 1 15 4.318v6.423a4.322 4.322 0 0 1-4.318 4.317H4.318A4.322 4.322 0 0 1 0 10.741V4.318Zm3.596 3.184c0-2.137 1.757-3.874 3.916-3.874s3.915 1.737 3.915 3.874c0 2.136-1.756 3.873-3.915 3.873-2.16 0-3.916-1.737-3.916-3.873Zm1.427 0c0 1.349 1.116 2.447 2.489 2.447 1.373 0 2.49-1.098 2.49-2.447 0-1.35-1.118-2.448-2.49-2.448-1.373 0-2.49 1.098-2.49 2.448Zm6.474-3.111a.921.921 0 1 0 0-1.843.921.921 0 0 0 0 1.843Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function WhatsappIcon({ color = '#fff', ...props }: ColoredIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={17} height={17} fill="none" viewBox="0 0 17 17" {...props}>
      <path
        fill={color}
        fillRule="evenodd"
        d="M14.029 2.398A8.122 8.122 0 0 0 8.245 0C3.738 0 .07 3.668.069 8.176c0 1.44.376 2.847 1.091 4.087L0 16.5l4.334-1.137a8.168 8.168 0 0 0 3.907.995h.004c4.506 0 8.174-3.668 8.176-8.176a8.124 8.124 0 0 0-2.392-5.784Zm-2.056 7.49c-.205-.103-1.209-.597-1.397-.665-.187-.068-.323-.102-.46.102-.135.205-.527.665-.646.801-.12.137-.238.154-.443.051-.033-.016-.079-.036-.135-.06-.287-.125-.855-.371-1.507-.954-.608-.542-1.018-1.21-1.137-1.415-.12-.204-.013-.315.09-.417.06-.06.131-.147.202-.232l.104-.126c.086-.1.124-.178.175-.282l.03-.058c.067-.137.033-.256-.018-.358-.034-.069-.227-.54-.403-.967l-.227-.55c-.146-.352-.295-.351-.414-.35h-.045A8.092 8.092 0 0 0 5.35 4.4a.75.75 0 0 0-.545.256l-.04.043c-.213.227-.675.72-.675 1.661 0 1.003.729 1.972.834 2.112v.001l.036.05c.244.35 1.538 2.208 3.454 3.035.488.21.868.336 1.165.43a2.8 2.8 0 0 0 1.287.081c.393-.058 1.209-.494 1.379-.97.17-.478.17-.887.12-.972-.042-.07-.139-.116-.282-.185a7.904 7.904 0 0 1-.11-.054Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function VkIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={12} fill="none" viewBox="0 0 20 12" {...props}>
      <path
        fill="#232323"
        d="M10.968 11.828c.508 0 .715-.338.71-.762-.026-1.598.595-2.458 1.715-1.337 1.24 1.24 1.497 2.1 3.003 2.1h2.666c.674 0 .939-.217.939-.557 0-.72-1.184-1.989-2.188-2.92-1.405-1.305-1.47-1.335-.26-2.905C19.052 3.497 21.016 1 19.28 1h-3.318c-.643 0-.69.362-.919.902-.829 1.956-2.405 4.49-3.003 4.102C11.414 5.6 11.7 4 11.748 1.62c.013-.628.01-1.06-.95-1.283A6.725 6.725 0 0 0 9.29.167c-1.894 0-3.2.794-2.458.932 1.309.244 1.183 3.077.878 4.3-.532 2.13-2.53-1.687-3.362-3.587C4.147 1.355 4.085 1 3.368 1H.656C.246 1 0 1.133 0 1.43c0 .502 2.467 5.6 4.822 8.142 2.296 2.479 4.566 2.256 6.146 2.256Z"
      />
    </svg>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} fill="none" viewBox="0 0 15 15" {...props}>
      <path
        stroke="#746D5F"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11.7 6.5v0a1.8 1.8 0 0 1 1.8 1.8V12a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h.4M7.5 8V1m0 0 2 2m-2-2-2 2"
      />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={9} height={10} fill="none" viewBox="0 0 9 10" {...props}>
      <path stroke="#fff" strokeWidth={1.5} d="M1 1.943v6.116a1 1 0 0 0 1.581.812l4.28-3.057a1 1 0 0 0 0-1.628L2.58 1.13A1 1 0 0 0 1 1.943Z" />
    </svg>
  );
}

export function CursorSliderIcon(props: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={90} height={112} fill="none" viewBox="0 0 90 112" {...props}>
      <rect width={87.5} height={110} x={1} y={1} stroke="#232323" strokeWidth={1.5} opacity={0.2} rx={36} />
      <path stroke="#746D5F" strokeLinecap="round" strokeWidth={1.5} d="M50.781 56.473h11.585" />
      <path stroke="#746D5F" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m56.84 50 6.44 6.44-6.44 5.945" />
      <path stroke="#746D5F" strokeLinecap="round" strokeWidth={1.5} d="M39.5 56.473H27.915" />
      <path stroke="#746D5F" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m33.441 50-6.44 6.44 6.44 5.945" />
    </svg>
  );
}
