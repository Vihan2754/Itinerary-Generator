import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const paymentRows = [
  {
    label: "Total Amount",
    value: (
      <>
        <span className="font-bold">₹ 9,00,000</span>
        <span className="font-light"> For 3 Pax (inclusive Of Gst)</span>
      </>
    ),
  },
  {
    label: "Tcs",
    value: "Not Collected",
  },
];

const installmentData = [
  {
    installment: "Installment 1",
    amount: "₹3,50,000",
    dueDate: "Initial Payment",
  },
  {
    installment: "Installment 2",
    amount: "₹4,00,000",
    dueDate: "Post Visa Approval",
  },
  {
    installment: "Installment 3",
    amount: "Remaining",
    dueDate: "20 Days Before Departure",
  },
];

export const SocialMediaLinksSection = () => {
  return (
    <section className="w-full flex flex-col items-center py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-[1213px]">
        <h2 className="mb-6 sm:mb-8 flex items-center justify-start [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] leading-tight sm:leading-8">
          <span className="text-black">Payment</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Plan</span>
        </h2>

        <div className="mb-8 sm:mb-10 lg:mb-12 space-y-4 sm:space-y-5">
        {paymentRows.map((row, index) => (
          <div key={index} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-0 overflow-hidden rounded-lg sm:rounded-xl border border-gray-200">
            <div className="w-full sm:w-[200px] lg:w-[250px] bg-[#e8e4f3] flex items-center justify-center sm:justify-start px-4 sm:px-6 lg:px-8 py-4">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-black text-base sm:text-lg lg:text-xl leading-6 sm:leading-7 text-center sm:text-left">
                {row.label}
              </span>
            </div>
            <div className="flex-1 bg-white flex items-center justify-center sm:justify-start px-4 sm:px-6 lg:px-8 py-4 border-t sm:border-t-0 sm:border-l border-gray-200">
              <span className="[font-family:'Roboto',Helvetica] text-black text-base sm:text-lg lg:text-xl leading-6 sm:leading-7 text-center sm:text-left">
                {row.value}
              </span>
            </div>
          </div>
        ))}
      </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <Card className="overflow-hidden border border-gray-300 shadow-none">
          <div className="bg-[#321e5d] rounded-t-[35px] sm:rounded-t-[40px] lg:rounded-t-[45px] h-[50px] sm:h-[56px] lg:h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
              Installment
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-b-[25px] sm:rounded-b-[30px] p-0">
            <div className="flex flex-col">
              {installmentData.map((item, index) => (
                <div
                  key={index}
                  className={`min-h-[75px] sm:min-h-[83px] lg:h-[91px] flex items-center justify-center px-3 ${
                    index !== installmentData.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl leading-6 sm:leading-7 lg:leading-8">
                    {item.installment}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-0 shadow-none">
          <div className="bg-[#321e5d] rounded-t-[35px] sm:rounded-t-[40px] lg:rounded-t-[45px] h-[50px] sm:h-[56px] lg:h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
              Amount
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-b-[25px] sm:rounded-b-[30px] p-0">
            <div className="flex flex-col">
              {installmentData.map((item, index) => (
                <div
                  key={index}
                  className={`min-h-[75px] sm:min-h-[83px] lg:h-[91px] flex items-center justify-center px-3 ${
                    index !== installmentData.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl leading-6 sm:leading-7 lg:leading-8">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-0 shadow-none">
          <div className="bg-[#321e5d] rounded-t-[35px] sm:rounded-t-[40px] lg:rounded-t-[45px] h-[50px] sm:h-[56px] lg:h-[61px] flex items-center justify-center">
            <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
              Due Date
            </h3>
          </div>
          <CardContent className="bg-[#f9eeff] rounded-b-[25px] sm:rounded-b-[30px] p-0">
            <div className="flex flex-col">
              {installmentData.map((item, index) => (
                <div
                  key={index}
                  className={`min-h-[75px] sm:min-h-[83px] lg:h-[91px] flex items-center justify-center px-3 sm:px-4 ${
                    index !== installmentData.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <span className="[font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl leading-6 sm:leading-7 lg:leading-8 text-center">
                    {item.dueDate}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </section>
  );
};
