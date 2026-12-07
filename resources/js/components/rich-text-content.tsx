
import DOMPurify from 'dompurify';

interface Props {
    content: string;
}

export default function RichTextContent({ content }: Props) {
    const cleanHTML = DOMPurify.sanitize(content);

    return (
        <div
            className="
                text-sm leading-7 text-muted-foreground md:text-base
                [&_p]:mb-3
                [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6
                [&_ol]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6
                [&_li]:mb-1
                [&_strong]:font-semibold [&_strong]:text-foreground
                [&_a]:text-[var(--forest)] [&_a]:underline
                [&_h1]:mb-3 [&_h1]:text-xl [&_h1]:font-bold
                [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-semibold
                [&_blockquote]:border-l-4 [&_blockquote]:border-[var(--gold)]
                [&_blockquote]:pl-4 [&_blockquote]:italic
            "
            dangerouslySetInnerHTML={{
                __html: cleanHTML,
            }}
        />
    );
}
