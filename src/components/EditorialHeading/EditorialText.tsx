type EditorialTextProps = {
  text: string;
  accentSuffix?: string;
  tailWords?: number;
};

/**
 * Splits a plain heading string so the final phrase renders inside a <span>,
 * inheriting the sitewide italic serif editorial accent style without altering SEO text.
 */
export default function EditorialText({
  text,
  accentSuffix,
  tailWords = 3,
}: EditorialTextProps) {
  if (accentSuffix && text.endsWith(accentSuffix)) {
    const lead = text.slice(0, -accentSuffix.length);
    return (
      <>
        {lead}
        <span>{accentSuffix}</span>
      </>
    );
  }

  const words = text.trim().split(/\s+/);
  if (words.length <= tailWords + 1) {
    const splitAt = Math.max(1, words.length - 1);
    return (
      <>
        {words.slice(0, splitAt).join(" ")}{" "}
        <span>{words.slice(splitAt).join(" ")}</span>
      </>
    );
  }

  return (
    <>
      {words.slice(0, -tailWords).join(" ")}{" "}
      <span>{words.slice(-tailWords).join(" ")}</span>
    </>
  );
}
