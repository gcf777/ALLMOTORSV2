import { Button } from "@/components/ui/button";

// Car spec data
const carSpecs = [
  { label: "Ano", value: "2024/24" },
  { label: "Km", value: "7.587" },
];

export const ModelOverviewSection = (): JSX.Element => {
  return (
    <section className="flex flex-row items-start gap-0 self-stretch w-full pl-[100px] pr-0 py-0 min-h-[932px]">
      {/* Left content: title, specs, price, CTA */}
      <div className="inline-flex flex-col items-start gap-[50px] pl-0 pr-[120px] pt-[100px] pb-[200px] flex-1">
        {/* Brand and model name */}
        <div className="inline-flex flex-col items-start gap-2.5">
          <p className="w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-bold text-[#00000080] text-2xl tracking-[7.20px] leading-[27.6px] whitespace-nowrap">
            TOYOTA
          </p>
          <h1 className="w-fit [font-family:'Poppins',Helvetica] font-bold text-neutral-900 text-[40px] tracking-[4.00px] leading-[46px] whitespace-nowrap">
            SW4 DIAMOND
          </h1>
        </div>
        {/* Specs: Ano and Km */}
        <div className="flex flex-col items-start gap-[30px] self-stretch w-full">
          <div className="flex h-[63px] items-start gap-[30px] self-stretch w-full rounded-[25px]">
            {carSpecs.map((spec) => (
              <div
                key={spec.label}
                className="w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-transparent text-base tracking-[0] leading-[18.4px]"
              >
                <span className="font-semibold text-[#00000080]">
                  {spec.label}
                  <br />
                </span>
                <span className="font-bold text-[#0b0b0b] text-2xl leading-[27.6px]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
          {/* Price */}
          <div className="flex h-[46px] items-start gap-[30px] self-stretch w-full rounded-[25px]">
            <div className="flex items-center w-fit mt-[-1.00px] [font-family:'Poppins',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-[23px]">
              <span className="font-semibold text-[#00000080]">R$</span>
              <span className="font-semibold text-[#00000080] text-[32px] leading-[36.8px]">
                &nbsp;
              </span>
              <span className="font-semibold text-[#0b0b0b] text-4xl leading-[41.4px]">
                390.000,00
              </span>
            </div>
          </div>
        </div>
        {/* Contact button */}
        <Button className="w-[293px] h-14 bg-neutral-900 rounded-[25px] hover:bg-neutral-800 [font-family:'Poppins',Helvetica] font-medium text-white text-xl text-center tracking-[0] leading-[23px] h-auto py-[14px]">
          Entrar em contato
        </Button>
      </div>
      {/* Car image */}
      <img
        className="w-[650px] h-[466px] object-cover self-end"
        alt="Rectangle"
        src="/figmaAssets/rectangle-5.png"
      />
    </section>
  );
};
