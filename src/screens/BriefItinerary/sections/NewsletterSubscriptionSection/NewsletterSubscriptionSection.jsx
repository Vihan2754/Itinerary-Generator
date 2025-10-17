import React from "react";

const tableData = [
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Nature/sightseeing",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
  {
    city: "Rio De Janeiro",
    activity: "Sydney Harbour Cruise & Taronga  Zoo",
    type: "Airlines Standard",
    time: "2-3 Hours",
  },
];

export const NewsletterSubscriptionSection = () => {
  return (
    <section className="w-full flex flex-col items-center gap-6 sm:gap-8 lg:gap-10 py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-[1206px]">
        <header className="flex items-center justify-start [font-family:'Roboto',Helvetica] font-bold text-2xl sm:text-3xl lg:text-[34px] leading-tight sm:leading-8 mb-6 sm:mb-8">
          <span className="text-black">Activity</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Table</span>
        </header>

        <div className="w-full overflow-x-auto">
        <div className="flex gap-3 min-w-[900px]">
          <div className="flex flex-col min-w-[140px] sm:min-w-[160px] lg:min-w-[177px]">
            <div className="h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
                City
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={`city-${index}`}
                  className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-start px-4 sm:px-5 lg:px-[26px] [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl leading-6 sm:leading-7 lg:leading-8"
                >
                  {row.city}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col flex-1 min-w-[350px] sm:min-w-[450px] lg:min-w-[524px]">
            <div className="h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
                Activity
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={`activity-${index}`}
                  className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-center px-3 sm:px-4 [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl leading-6 sm:leading-7 lg:leading-8 text-center"
                >
                  {row.activity}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col min-w-[160px] sm:min-w-[180px] lg:min-w-[204px]">
            <div className="h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8">
                Type
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={`type-${index}`}
                  className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-center px-3 sm:px-4 [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl leading-6 sm:leading-7 lg:leading-8 text-center"
                >
                  {row.type}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col min-w-[180px] sm:min-w-[220px] lg:min-w-[251px]">
            <div className="h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] leading-6 sm:leading-8 text-center px-2">
                Time Required
              </span>
            </div>
            <div className="bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col">
              {tableData.map((row, index) => (
                <div
                  key={`time-${index}`}
                  className="min-h-[65px] sm:min-h-[73px] lg:h-[82px] flex items-center justify-center px-3 sm:px-4 [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl leading-6 sm:leading-7 lg:leading-8"
                >
                  {row.time}
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};
