import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const timeSlots = [
  {
    time: "Morning",
    description: "Arrive In Singapore. Transfer From Airport To Hotel.",
    width: "w-[76px]",
    descWidth: "w-[598px]",
    gap: "gap-[51px]",
    top: "top-[23px]",
  },
  {
    time: "Afternoon",
    description:
      "Check Into Your Hotel. \nvisit Marina Bay Sands Sky Park (2-3 Hours). \noptional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.",
    width: "w-[91px]",
    descWidth: "w-[618px]",
    gap: "gap-9",
    top: "top-[92px]",
    multiline: true,
  },
  {
    time: "Evening",
    description:
      "Explore Gardens By The Bay, Including Super Tree Grove (3-4 Hours)",
    width: "w-[71px]",
    descWidth: "w-[618px]",
    gap: "gap-14",
    top: "top-[251px]",
  },
];

export const MainContentSection = () => {
  return (
    <section className="relative w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <Card className="relative border-0 shadow-none w-full max-w-[1213px]">
        <CardContent className="relative p-0">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:items-center items-start w-full">
            {/* Day Label - Vertical */}
            <div className="flex-shrink-0 w-[60px] sm:w-[73px] h-[120px] sm:h-[180px] lg:h-[308px] bg-[#321e5d] rounded-[20px] sm:rounded-[30px] flex items-center justify-center">
              <div className="-rotate-90 [font-family:'Roboto',Helvetica] font-bold text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8 whitespace-nowrap">
                Day 2
              </div>
            </div>

            {/* Image and Date/Title Section */}
            <div className="flex flex-col items-center gap-3 sm:gap-4 flex-shrink-0 lg:self-center">
              <img
                className="w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] lg:w-[216px] lg:h-[216px] object-cover rounded-full"
                alt="Day 2 destination"
                src="/ellipse-1847-1.png"
              />
              <div className="text-center">
                <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8 whitespace-nowrap mb-2">
                  27th November
                </div>
                <div className="w-[200px] sm:w-[250px] lg:w-[299px] [font-family:'Roboto',Helvetica] font-normal text-black text-sm sm:text-base lg:text-xl tracking-[0] leading-[20px] sm:leading-[23px]">
                  Singapore City Excursion
                </div>
              </div>
            </div>

            {/* Timeline - Vertical */}
            <div className="hidden lg:flex relative flex-shrink-0 items-center justify-center px-4 lg:self-center lg:-mt-6">
              <img
                className="w-5 h-[235px]"
                alt="Timeline"
                src="/group-1618874052-1.png"
              />
            </div>

            {/* Activity Timeline */}
            <div className="flex-1 flex flex-col gap-4 sm:gap-6 w-full lg:self-center">
              {timeSlots.map((slot, index) => (
                <div key={index} className="flex flex-col sm:flex-row gap-2 sm:gap-6 lg:gap-9">
                  <div className="flex-shrink-0 min-w-[90px] lg:min-w-[100px] [font-family:'Roboto',Helvetica] font-bold text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8 whitespace-nowrap">
                    {slot.time}
                  </div>
                  <div className="flex-1 [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl tracking-[0] leading-6 sm:leading-7 lg:leading-8 whitespace-pre-line">
                    {slot.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
