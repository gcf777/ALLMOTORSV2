import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const InquiryFormSection = (): JSX.Element => {
  const [agreed, setAgreed] = useState(false);

  // Row pairs of form fields
  const fieldRows = [
    [
      { id: "modelo", placeholder: "Modelo" },
      { id: "nome", placeholder: "Nome" },
    ],
    [
      { id: "telefone", placeholder: "Telefone" },
      { id: "email", placeholder: "E-mail" },
    ],
  ];

  return (
    <section className="flex flex-col items-start gap-[50px] px-[100px] py-[50px] self-stretch w-full bg-[#f7f7f7]">
      {/* Section heading */}
      <div className="flex flex-col items-start gap-2.5 self-stretch w-full">
        <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-[35px] tracking-[0] leading-[40.2px]">
          Você está procurando
          <br />
          algum modelo em específico?
        </h2>
        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#0b0b0b] text-lg tracking-[-0.13px] leading-[20.7px]">
          Deixe seu contato para que a nossa equipe entre em <br />
          contato com você!
        </p>
      </div>
      {/* Form card */}
      <Card className="self-stretch w-full rounded-[20px] border border-solid border-[#00000080] bg-transparent shadow-none">
        <CardContent className="flex flex-col items-start justify-center gap-10 p-[50px]">
          {/* Form fields */}
          <div className="flex flex-col items-start justify-center gap-[25px] self-stretch w-full">
            {/* Render each row of two fields */}
            {fieldRows.map((row, rowIndex) => (
              <div
                key={`row-${rowIndex}`}
                className="flex items-start gap-[50px] self-stretch w-full"
              >
                {row.map((field) => (
                  <Input
                    key={field.id}
                    id={field.id}
                    placeholder={field.placeholder}
                    className="flex-1 h-[46px] px-[15px] py-0 rounded-lg border border-solid border-[#00000080] [font-family:'Poppins',Helvetica] font-normal text-[#00000080] text-lg tracking-[-0.13px] leading-[20.7px] bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-[#00000080] placeholder:text-lg placeholder:[font-family:'Poppins',Helvetica]"
                  />
                ))}
              </div>
            ))}

            {/* Submit button */}
            <Button className="h-[46px] self-stretch w-full bg-[#0b0b0b] rounded-lg overflow-hidden hover:bg-[#0b0b0b]/90 [font-family:'Poppins',Helvetica] font-normal text-[#ffffff4c] text-lg text-center tracking-[-0.13px] leading-[20.7px]">
              Enviar
            </Button>
          </div>
          {/* LGPD consent checkbox */}
          <div className="flex items-start gap-[5px] self-stretch w-full">
            <Checkbox
              id="lgpd"
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked as boolean)}
              className="mt-[1px] w-[13px] h-[13px] shrink-0 border-[#0b0b0b] rounded-none"
            />
            <Label
              htmlFor="lgpd"
              className="flex-1 [font-family:'Poppins',Helvetica] font-light text-[#0b0b0b] text-[15px] tracking-[0] leading-[17.2px] cursor-pointer"
            >
              De acordo com a LGPD, concordo em fornecer os dados acima para que
              a Touring Cars entre em contato comigo para apresentar serviços.
              Seu nome, e-mail e telefone serão usados de acordo com a nossa
              Política de Privacidade.
            </Label>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
