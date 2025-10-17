import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const faqPoints = [
  "Airlines Standard Policy",
  "Flight/hotel Cancellation",
  "Trip Insurance",
  "Hotel Check-in & Check Out",
  "Visa Rejection",
];

const faqDetails = [
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any Cost.",
  "In Case Of Visa Rejection, Visa Fees Or Any Other Non Cancellable\nComponent Cannot Be Reimbursed At Any Cost.",
];

export const FAQsSection = () => {
  return (
    <section className="w-full flex flex-col items-center gap-6 sm:gap-8 lg:gap-[34px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1201px]">
        <h2 className="flex items-center justify-start [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8 mb-6 sm:mb-8">
          <span className="text-black">Important</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Notes</span>
        </h2>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-3 w-full">
        <Card className="flex-shrink-0 w-full lg:w-[341px] border-0 shadow-none bg-transparent">
          <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
              Point
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 min-h-[380px] sm:min-h-[420px] lg:min-h-[450px] flex flex-col justify-start pt-8 sm:pt-10 lg:pt-[52px] gap-[60px] sm:gap-[70px] lg:gap-[82px]">
            {faqPoints.map((point, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-[55px] [font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-7 lg:leading-8 text-center px-3 sm:px-4"
              >
                {point}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="flex-1 border-0 shadow-none bg-transparent w-full">
          <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
              Details
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 min-h-[380px] sm:min-h-[420px] lg:min-h-[450px] flex flex-col justify-start pt-7 sm:pt-9 lg:pt-[44px] gap-[55px] sm:gap-[63px] lg:gap-[72px]">
            {faqDetails.map((detail, index) => (
              <div
                key={index}
                className="flex items-center justify-center h-[65px] mx-auto [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl text-center tracking-[0] leading-[22px] sm:leading-[24px] lg:leading-[25px] px-4 sm:px-8 lg:px-0"
                style={{ width: '582px', maxWidth: '100%' }}
              >
                {detail.split("\n").map((line, lineIndex) => (
                  <React.Fragment key={lineIndex}>
                    {line}
                    {lineIndex < detail.split("\n").length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
        </div>
      </div>
    </section>
  );
};
