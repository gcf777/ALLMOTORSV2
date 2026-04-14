import { Button } from "@/components/ui/button";

export const InteriorGallerySection = (): JSX.Element => {
  return (
    <section className="relative self-stretch w-full h-[422px] bg-[url(/figmaAssets/rectangle-5-1.png)] bg-cover bg-[50%_50%] overflow-hidden">
      {/* Navigation arrows container - vertically centered */}
      <div className="flex w-full items-center justify-between px-5 py-0 absolute top-1/2 -translate-y-1/2">
        <Button
          variant="ghost"
          size="icon"
          className="h-auto w-auto p-0 bg-transparent hover:bg-transparent flex items-center justify-center"
          aria-label="Previous image"
        >
          <span className="flex items-center [text-shadow:0px_0px_15px_#00000066] [font-family:'Material_Icons',Helvetica] font-normal text-[#ffffffbf] text-[40px] tracking-[0] leading-[46px] whitespace-nowrap">
            chevron_left
          </span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-auto w-auto p-0 bg-transparent hover:bg-transparent flex items-center justify-center"
          aria-label="Next image"
        >
          <span className="flex items-center w-9 [text-shadow:0px_0px_15px_#00000066] [font-family:'Material_Icons',Helvetica] font-normal text-white text-[40px] tracking-[0] leading-[46px]">
            chevron_right
          </span>
        </Button>
      </div>
    </section>
  );
};
