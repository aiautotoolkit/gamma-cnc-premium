import Image from 'next/image';

type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  image?: string;
  imageAlt?: string;
};

export function PageHero({ index, eyebrow, title, lead, image, imageAlt = '' }: PageHeroProps) {
  return (
    <section className={`page-hero ${image ? 'page-hero--image' : ''}`}>
      {image ? (
        <Image className="page-hero__image" src={image} alt={imageAlt} fill priority sizes="100vw" />
      ) : null}
      <div className="page-hero__shade" />
      <div className="page-hero__grid" aria-hidden="true" />
      <div className="page-hero__inner shell">
        <div className="page-hero__meta">
          <span>{index}</span><span>{eyebrow}</span><span>Gamma CNC / Reggio Emilia</span>
        </div>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}
