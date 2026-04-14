import { ContactFooterSection } from "./sections/ContactFooterSection";
import { FeatureDetailsSection } from "./sections/FeatureDetailsSection";
import { InquiryFormSection } from "./sections/InquiryFormSection";
import { InteriorGallerySection } from "./sections/InteriorGallerySection";
import { ModelOverviewSection } from "./sections/ModelOverviewSection";
import { TechnicalSpecsSection } from "./sections/TechnicalSpecsSection";

export const DetailsMobile = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start bg-app-background w-full">
      {/* Top Navigation Bar */}
      <header className="flex items-center gap-2.5 px-0 py-[50px] self-stretch w-full">
        {/* Left: Menu icon */}
        <div className="flex items-center gap-2.5 px-[70px] py-0 flex-1 self-stretch">
          <img
            className="w-[34px] h-[34px] object-cover"
            alt="Menu"
            src="/figmaAssets/icons8-menu-1.png"
          />
        </div>
        {/* Center: Logo */}
        <div className="flex items-center justify-center gap-2.5 self-stretch flex-1">
          <img
            className="w-[47px] h-[58px] object-cover"
            alt="Tclogo"
            src="/figmaAssets/tclogo-1.png"
          />
        </div>
        {/* Right: Empty spacer to balance the layout */}
        <div className="h-16 flex-1" />
      </header>
      {/* Model Overview Section */}
      <ModelOverviewSection />
      {/* "Imagens" heading */}
      <div className="gap-[30px] pl-[100px] pr-0 pt-[150px] pb-[50px] self-stretch w-full flex flex-col items-start">
        <h2 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-[40px] tracking-[0] leading-[46px] whitespace-nowrap">
          Imagens
        </h2>
      </div>
      {/* Interior Gallery Section */}
      <InteriorGallerySection />
      {/* "Ficha técnica" heading */}
      <div className="gap-[30px] pl-[100px] pr-0 pt-[100px] pb-[50px] self-stretch w-full flex flex-col items-start">
        <h2 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-[40px] tracking-[0] leading-[46px] whitespace-nowrap">
          Ficha técnica
        </h2>
      </div>
      {/* Technical Specs Section */}
      <TechnicalSpecsSection />
      {/* "Detalhes" heading */}
      <div className="gap-[30px] pl-[100px] pr-0 pt-[100px] pb-[50px] self-stretch w-full flex flex-col items-start">
        <h2 className="mt-[-1.00px] [font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-[40px] tracking-[0] leading-[46px] whitespace-nowrap">
          Detalhes
        </h2>
      </div>
      {/* Feature Details Section */}
      <FeatureDetailsSection />
      {/* Inquiry Form Section */}
      <InquiryFormSection />
      {/* Contact Footer Section */}
      <ContactFooterSection />
    </div>
  );
};
