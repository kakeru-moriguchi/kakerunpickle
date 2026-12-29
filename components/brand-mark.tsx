import Image from "next/image";

export function BrandMark() {
  const officialLogoPath = process.env.NEXT_PUBLIC_BRAND_LOGO_PATH;

  return (
    <span className="brand-mark" aria-label="かけるんピックル">
      {officialLogoPath ? (
        <Image src={officialLogoPath} alt="かけるんピックル" width={220} height={48} priority />
      ) : (
        <span className="brand-mark__type" aria-hidden="true">かけるんピックル</span>
      )}
      <span className="brand-mark__accent" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </span>
    </span>
  );
}
