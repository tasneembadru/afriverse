
"use client";

export default function AfriverseLogo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="afriGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>

      <circle cx="60" cy="60" r="54" fill="url(#afriGradient)" opacity="0.15" />

      <path
        d="M58 15
           L68 22
           L78 38
           L70 52
           L82 66
           L74 78
           L66 96
           L56 104
           L44 92
           L42 76
           L34 62
           L38 48
           L30 36
           L42 24
           Z"
        fill="url(#afriGradient)"
      />

      <circle cx="48" cy="42" r="3" fill="#16A34A" />
      <circle cx="70" cy="58" r="3" fill="#EA580C" />
      <circle cx="60" cy="82" r="3" fill="#2563EB" />

      <path
        d="M48 42 L70 58 L60 82"
        stroke="#FFFFFF"
        strokeWidth="2"
        opacity="0.8"
      />
    </svg>
  );
}