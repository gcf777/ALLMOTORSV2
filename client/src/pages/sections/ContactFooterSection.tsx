import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

// Social media icons data
const socialIcons = [
  { alt: "Insta", src: "/figmaAssets/insta-1.png" },
  { alt: "Face", src: "/figmaAssets/face-1.png" },
  { alt: "Youtube", src: "/figmaAssets/youtube-1.png" },
  { alt: "Whatsapp", src: "/figmaAssets/whatsapp-1.png" },
];

// Contact info data
const contactItems = [
  { label: "WhatsApp" },
  { label: "contato@touringcars.com.br" },
  { label: "(81) 3512-9411" },
];

export const ContactFooterSection = (): JSX.Element => {
  const [_email, setEmail] = useState("");

  return (
    <footer className="flex flex-col w-full items-start gap-[60px] px-[70px] py-[30px] bg-[#f7f7f7]">
      {/* Top horizontal rule */}
      <Separator className="w-full bg-[#00000020] h-px" />
      {/* Main content area */}
      <div className="flex flex-col items-start justify-between gap-[40px] self-stretch w-full">
        {/* Brand section */}
        <div className="flex flex-col items-start gap-[30px] self-stretch w-full">
          <img
            className="w-40 h-8 object-cover"
            alt="Touringcars"
            src="/figmaAssets/touringcars.png"
          />
          <p className="[font-family:'Poppins',Helvetica] font-medium text-[#0b0b0b] text-[19px] tracking-[0] leading-[21.8px] whitespace-nowrap">
            Qualidade, Segurança, Transparência.
          </p>
          {/* Social media icons */}
          <div className="flex items-center gap-5 pl-2.5 py-2.5">
            {socialIcons.map((icon) => (
              <img
                key={icon.alt}
                className="w-[22px] h-[22px] object-cover cursor-pointer"
                alt={icon.alt}
                src={icon.src}
              />
            ))}
          </div>
        </div>
        {/* Contact section */}
        <div className="flex flex-col items-start gap-5 self-stretch w-full">
          <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-xl tracking-[1.40px] leading-[23px] whitespace-nowrap">
            Contato
          </h3>
          {contactItems.map((item) => (
            <p
              key={item.label}
              className="[font-family:'Poppins',Helvetica] font-medium text-[#0b0b0b] text-[19px] tracking-[0] leading-[21.8px] whitespace-nowrap"
            >
              {item.label}
            </p>
          ))}
        </div>
        {/* Subscribe section */}
        <div className="flex flex-col items-start gap-5 self-stretch w-full">
          <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#0b0b0b] text-xl tracking-[1.40px] leading-[23px] whitespace-nowrap">
            Inscreva-se
          </h3>
          <p className="[font-family:'Poppins',Helvetica] font-medium text-[#0b0b0b] text-[19px] tracking-[0] leading-[21.8px]">
            Informe seu email para receber as
            <br />
            últimas novidades da Touring Cars.
          </p>
          {/* Email input and submit button */}
          <div className="flex items-center gap-5">
            <Input
              className="w-[177px] h-[42px] px-5 rounded-lg border border-solid border-[#00000080] [font-family:'Poppins',Helvetica] font-normal text-[#00000080] text-lg tracking-[-0.13px] leading-[20.7px] bg-transparent"
              placeholder="E-mail"
              type="email"
              defaultValue=""
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button
              className="h-[42px] px-5 py-0 bg-[#0b0b0b] rounded-lg border border-solid border-[#0000004c] hover:bg-[#2a2a2a]"
              type="button"
            >
              <img
                className="w-9 h-9 object-cover"
                alt="Arrowright"
                src="/figmaAssets/arrowright.png"
              />
            </Button>
          </div>
        </div>
      </div>
      {/* Copyright */}
      <div className="flex items-start justify-around gap-2.5 pt-5 pb-0 px-0 self-stretch w-full border-t border-solid border-[#00000020]">
        <p className="[font-family:'Poppins',Helvetica] font-light text-black text-lg tracking-[0] leading-[20.7px] whitespace-nowrap">
          ©️ 2024 Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};
