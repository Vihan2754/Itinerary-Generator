import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const tableData = [
  {
    category: "Flight",
    count: "2",
    details: "All Flights Mentioned",
    status: "Awaiting  Confirmation",
  },
  {
    category: "Tourist  Tax",
    count: "2",
    details:
      "Yotel (singapore), Oakwood (sydney), Mercure (cairns),  \nnovotel (gold Coast), Holiday Inn (melbourne)",
    status: "Awaiting  Confirmation",
  },
  {
    category: "Hotel",
    count: "2",
    details: "Airport To Hotel - Hotel To Attractions - Day Trips If Any",
    status: "Included",
  },
];

export const RelatedProductsSection = () => {
  return (
    <section className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1200px]">
        <h2 className="flex items-center justify-start mb-6 sm:mb-8 [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8">
          <span className="text-black">Inclusion</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Summary</span>
        </h2>

        <div className="w-full overflow-x-auto">
        <div className="flex gap-1.5 sm:gap-2 lg:gap-2 min-w-[800px]">
        <div className="flex-none w-[150px] sm:w-[180px] lg:w-[185px]">
          <Card className="border-0 shadow-none">
            <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                Category
              </h3>
            </div>
            <CardContent className="w-full bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="min-h-[70px] sm:min-h-[80px] lg:h-[88.33px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8 px-2"
                >
                  {row.category}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[100px] sm:w-[120px] lg:w-[131px]">
          <Card className="border-0 shadow-none">
            <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                Count
              </h3>
            </div>
            <CardContent className="w-full bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="min-h-[70px] sm:min-h-[80px] lg:h-[88.33px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8"
                >
                  {row.count}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[350px] sm:w-[450px] lg:w-[584px]">
          <Card className="border-0 shadow-none">
            <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                Details
              </h3>
            </div>
            <CardContent className="w-full bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="min-h-[70px] sm:min-h-[80px] lg:h-[88.33px] flex items-center justify-center px-3 sm:px-4 [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl text-center tracking-[0] leading-6 sm:leading-7 lg:leading-8"
                >
                  {row.details.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < row.details.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex-none w-[200px] sm:w-[240px] lg:w-[269px]">
          <Card className="border-0 shadow-none">
            <div className="w-full h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <h3 className="[font-family:'Roboto',Helvetica] font-medium text-white text-base sm:text-lg lg:text-[26px] tracking-[0] leading-6 sm:leading-8 px-2">
                Status / Comments
              </h3>
            </div>
            <CardContent className="w-full bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] p-0 flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={index}
                  className="min-h-[70px] sm:min-h-[80px] lg:h-[88.33px] flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl tracking-[0] leading-6 sm:leading-8 px-2 text-center"
                >
                  {row.status}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        </div>
        </div>

        <div className="w-full mt-6 sm:mt-8 lg:mt-[29px]">
          <p className="[font-family:'Roboto',Helvetica] font-medium text-black text-base sm:text-lg tracking-[0] leading-6 sm:leading-8">
            Transfer Policy(refundable Upon Claim)
          </p>
          <p className="[font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-lg tracking-[0] leading-6 sm:leading-7 lg:leading-8 mt-[6px]">
            If Any Transfer Is Delayed Beyond 15 Minutes, Customers May Book An
            App-based Or Radio Taxi And Claim A Refund For That Specific Leg.
          </p>
        </div>
      </div>
    </section>
  );
};
