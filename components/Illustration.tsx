export default function Illustration({ visible }: { visible: boolean }) {
  return (
    <figure
      className={`mt-12 h-[180px] w-[60%] max-w-[240px] text-ink transition-opacity duration-300 ease-out [@media(max-height:500px)]:h-[120px] sm:w-[50%] lg:max-w-[240px] ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cautio-gate-illustration.jpg"
        alt="A payment slip beside an arched gate with a check mark, joined by a dotted line."
        className="h-full w-full object-contain"
      />
    </figure>
  );
}
