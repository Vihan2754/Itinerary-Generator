import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const flightData = [
  {
    date: "Thu 10 Jan'24",
    airline: "Fly Air India (ax-123)",
    route: "From Delhi (del) To Singapore (sin).",
  },
  {
    date: "Thu 10 Jan'24",
    airline: "Fly Air India (ax-123)",
    route: "From Delhi (del) To Singapore (sin).",
  },
  {
    date: "Thu 10 Jan'24",
    airline: "Fly Air India (ax-123)",
    route: "From Delhi (del) To Singapore (sin).",
  },
  {
    date: "Thu 10 Jan'24",
    airline: "Fly Air India (ax-123)",
    route: "From Delhi (del) To Singapore (sin).",
  },
];

export const FeaturedProductsSection = () => {
  return (
    <section className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1207px]">
        <h2 className="flex items-center justify-start mb-6 sm:mb-8 [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8">
          <span className="text-black">Flight</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Summary</span>
        </h2>

        <div className="w-full max-w-[1207px] space-y-3 sm:space-y-4">
          {flightData.map((flight, index) => (
            <Card key={index} className="w-full border border-[#4ba1eb] rounded-[30px] overflow-hidden shadow-none">
              <CardContent className="p-0">
                <div className="w-full overflow-x-auto">
                  <div className="min-w-[600px] lg:min-w-full">
                    <div className="flex items-stretch">
                      <div className="w-[180px] sm:w-[220px] lg:w-[319px] bg-[#f5f0ff] flex items-center justify-center px-4 sm:px-6 py-4 sm:py-5 lg:py-6">
                        <div className="[font-family:'Roboto',Helvetica] font-medium text-black text-base sm:text-lg lg:text-[26px] tracking-[0] leading-6 sm:leading-7 lg:leading-8 text-center">
                          {flight.date}
                        </div>
                      </div>
                      <div className="flex-1 bg-[#fafafa] flex items-center px-4 sm:px-6 lg:px-[43px] py-4 sm:py-5 lg:py-6">
                        <div className="[font-family:'Roboto',Helvetica] text-sm sm:text-base lg:text-[26px] tracking-[0] leading-6 sm:leading-7 lg:leading-8">
                          <span className="font-bold text-black">
                            {flight.airline}
                          </span>
                          <span className="font-light text-black">
                            {" "}
                            {flight.route}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-4 sm:mt-6 [font-family:'Roboto',Helvetica] font-light text-black text-xs sm:text-sm lg:text-lg tracking-[0] leading-5 sm:leading-6 lg:leading-8">
          Note: All Flights Include Meals, Seat Choice (excluding XL), And 20kg/25kg Checked Baggage.
        </p>
      </div>
    </section>
  );
};
