import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const serviceItems = [
  "Flight Tickets And Hotel Vouchers",
  "Web Check-in",
  "Support",
  "Cancellation Support",
  "Trip Support",
];

const detailItems = [
  "Delivered 3 Days Post Full Payment",
  "Boarding Pass Delivery Via Email/whatsapp",
  "Chat Support – Response Time: 4 Hours",
  "Provided",
  "Response Time: 5 Minutes",
];

export const CustomerReviewsSection = () => {
  return (
    <section className="w-full flex flex-col items-center gap-6 sm:gap-8 lg:gap-[41px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1200px]">
        <h2 className="flex items-center justify-start [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8 mb-6 sm:mb-8">
          <span className="text-black">Scope Of</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Service</span>
        </h2>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="overflow-hidden border-0 shadow-none">
          <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
              Service
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 min-h-[350px] sm:min-h-[380px] lg:min-h-[420px] flex flex-col justify-start pt-6 sm:pt-8 lg:pt-[33px] pb-6 sm:pb-8">
            {serviceItems.map((item, index) => (
              <div
                key={index}
                className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-center px-3 sm:px-4"
              >
                <p className="[font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-7 lg:leading-8 text-center">
                  {item}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-0 shadow-none">
          <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
              Details
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 min-h-[350px] sm:min-h-[380px] lg:min-h-[420px] flex flex-col justify-start pt-6 sm:pt-8 lg:pt-[34px] pb-6 sm:pb-8">
            {detailItems.map((item, index) => (
              <div
                key={index}
                className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-center px-3 sm:px-4"
              >
                <p className="[font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-7 lg:leading-8 text-center">
                  {item}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
        </div>
      </div>
    </section>
  );
};
