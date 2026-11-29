import Image from "next/image";

/**
 * A project's homepage screenshot used as a card background.
 * The image is a tall capture (1440 x 2700), so while the parent `.group`
 * is hovered it slowly pans from the top of the page to the bottom, like
 * someone scrolling the site.
 */
export default function WorkShot({
    src,
    alt,
    sizes,
    priority,
    className = "",
}: {
    src: string;
    alt: string;
    sizes: string;
    priority?: boolean;
    className?: string;
}) {
    return (
        <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`work-shot object-cover object-top group-hover:object-bottom ${className}`}
        />
    );
}
