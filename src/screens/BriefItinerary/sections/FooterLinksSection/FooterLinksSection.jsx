import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const visaDetails = [
  { label: "Visa Type", value: "123456" },
  { label: "Validity", value: "123456" },
  { label: "Processing Date", value: "123456" },
];

export const FooterLinksSection = () => {
  return (
    <section className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1207px]">
        <h2 className="font-bold text-2xl sm:text-3xl lg:text-[34px] [font-family:'Roboto',Helvetica] tracking-[0] leading-tight sm:leading-8 mb-6 sm:mb-8">
          <span className="text-black">Visa </span>
          <span className="text-[#670098]">Details</span>
        </h2>

        <Card className="bg-white rounded-[30px] border border-gray-300 w-full">
        <CardContent className="p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {visaDetails.map((detail, index) => (
              <div
                key={index}
                className="flex flex-col items-start justify-center"
              >
                <p className="[font-family:'Roboto',Helvetica] text-sm sm:text-base lg:text-lg tracking-[0] leading-6 sm:leading-7">
                  <span className="font-bold text-black block mb-1">{detail.label} :</span>
                  <span className="text-black font-normal">{detail.value}</span>
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </section>
  );
};
