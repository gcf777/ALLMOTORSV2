import { Card, CardContent } from "@/components/ui/card";

// Technical specification data
const specRows = [
  [
    { label: "MOTOR", value: "2.8 4 CILINDROS" },
    { label: "CV", value: "204CV" },
  ],
  [
    { label: "TORQUE", value: "50,9KGFM" },
    {
      label: "TRANSMISSÃO",
      value: (
        <>
          AUTOMÁTICA DE 6 <br />
          VELOCIDADES
        </>
      ),
    },
  ],
  [
    { label: "TRAÇÃO", value: "INTEGRAL" },
    { label: "0-100KM/H", value: "11,8S" },
  ],
  [
    { label: "VELOCIDADE MÁXIMA", value: "180KM/H" },
    { label: "COR", value: "BRANCO LUNAR" },
  ],
  [
    { label: "BANCOS", value: "COURO CARAMELO" },
    { label: "LUGARES", value: "7" },
  ],
  [
    { label: "BANCOS", value: "COURO CARAMELO" },
    { label: "LUGARES", value: "7" },
  ],
  [
    { label: "COMBUSTÍVEL", value: "DIESEL" },
    { label: "PORTA-MALAS", value: "500L" },
  ],
];

export const TechnicalSpecsSection = (): JSX.Element => {
  return (
    <div className="flex items-start gap-[30px] px-[100px] py-0 self-stretch w-full">
      <Card className="flex flex-col w-full max-w-[533px] rounded-[25px] border border-solid border-[#00000033] bg-transparent shadow-none">
        <CardContent className="flex flex-col gap-[50px] p-20">
          {specRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex items-start justify-between self-stretch w-full"
            >
              {row.map((spec, colIndex) => (
                <div
                  key={colIndex}
                  className="flex-1 [font-family:'Poppins',Helvetica] font-normal text-transparent text-[15px] leading-[17.2px]"
                >
                  <span className="font-semibold text-[#00000080] tracking-[0.23px]">
                    {spec.label}
                    <br />
                  </span>
                  <span className="font-bold text-[#0b0b0b] text-xl tracking-[0] leading-[23px]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
