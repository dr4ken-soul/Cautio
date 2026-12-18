type LogoProps = {
  className?: string;
};

export default function Logo({ className = 'h-8 w-8' }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-current ${className}`}
      style={{
        maskImage: "url('/cautio-logo.png')",
        WebkitMaskImage: "url('/cautio-logo.png')",
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  );
}
