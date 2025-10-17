import React from "react";

const hotelBookings = [
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
  {
    city: "Singapore",
    checkIn: "24/02/2024",
    checkOut: "24/02/2024",
    nights: "2",
    hotelName: "Super Townhouse Oak\nvashi Formerly Blue Diamond",
  },
];

const notes = [
  "1. All Hotels Are Tentative And Can Be Replaced With Similar.",
  "2. Breakfast Included For All Hotel Stays.",
  "3. All Hotels Will Be 4* And Above Category",
  "A maximum occupancy of 2 people/room is allowed in most hotels.",
];

export const PromotionsSection = () => {
  return (
    <section className="w-full flex flex-col items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="w-full max-w-[1207px]">
        <header className="font-bold text-2xl sm:text-3xl lg:text-[34px] mb-6 sm:mb-8 flex items-center [font-family:'Roboto',Helvetica] tracking-[0] leading-tight sm:leading-8">
          <span className="text-black">Hotel</span>
          <span className="mx-1"> </span>
          <span className="text-[#670098]">Bookings</span>
        </header>

        <div className="w-full overflow-x-auto">
        <div className="flex gap-1.5 sm:gap-2 lg:gap-2 min-w-[800px]">
          <div className="flex flex-col">
            <div className="w-[180px] sm:w-[220px] lg:w-[257px] h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                City
              </span>
            </div>
            <div className="w-[180px] sm:w-[220px] lg:w-[257px] min-h-[350px] sm:min-h-[400px] lg:h-[442px] bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col items-center pt-6 sm:pt-8 lg:pt-9 gap-[45px] sm:gap-[51px] lg:gap-[57px]">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`city-${index}`}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8"
                >
                  {booking.city}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="w-[150px] sm:w-[180px] lg:w-[215px] h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8 whitespace-nowrap">
                Check In
              </span>
            </div>
            <div className="w-[150px] sm:w-[180px] lg:w-[215px] min-h-[350px] sm:min-h-[400px] lg:h-[442px] bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col items-center pt-6 sm:pt-8 lg:pt-9 gap-[45px] sm:gap-[51px] lg:gap-[57px]">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`checkin-${index}`}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl tracking-[0] leading-6 sm:leading-8"
                >
                  {booking.checkIn}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="w-[150px] sm:w-[185px] lg:w-[219px] h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8 whitespace-nowrap">
                Check Out
              </span>
            </div>
            <div className="w-[150px] sm:w-[185px] lg:w-[220px] min-h-[350px] sm:min-h-[400px] lg:h-[442px] bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col items-center pt-6 sm:pt-8 lg:pt-9 gap-[45px] sm:gap-[51px] lg:gap-[57px]">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`checkout-${index}`}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl tracking-[0] leading-6 sm:leading-8"
                >
                  {booking.checkOut}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="w-[100px] sm:w-[120px] lg:w-[138px] h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                Nights
              </span>
            </div>
            <div className="w-[100px] sm:w-[120px] lg:w-[138px] min-h-[350px] sm:min-h-[400px] lg:h-[442px] bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col items-center pt-6 sm:pt-8 lg:pt-9 gap-[45px] sm:gap-[51px] lg:gap-[57px]">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`nights-${index}`}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8"
                >
                  {booking.nights}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="w-[220px] sm:w-[280px] lg:w-[335px] h-[50px] sm:h-[56px] lg:h-[61px] bg-[#321e5d] rounded-[35px_35px_0px_0px] sm:rounded-[40px_40px_0px_0px] lg:rounded-[45px_45px_0px_0px] flex items-center justify-center">
              <span className="[font-family:'Roboto',Helvetica] font-medium text-white text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8">
                Hotel Name
              </span>
            </div>
            <div className="w-[220px] sm:w-[280px] lg:w-[336px] min-h-[350px] sm:min-h-[400px] lg:h-[442px] bg-[#f9eeff] rounded-[0px_0px_25px_25px] sm:rounded-[0px_0px_30px_30px] flex flex-col items-center pt-6 sm:pt-8 lg:pt-9 gap-[25px] sm:gap-[28px] lg:gap-[31px]">
              {hotelBookings.map((booking, index) => (
                <div
                  key={`hotel-${index}`}
                  className="flex items-center justify-center [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-xl text-center tracking-[0] leading-[20px] sm:leading-[23px] lg:leading-[25px] whitespace-pre-line px-2"
                >
                  {booking.hotelName}
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>

        <div className="flex flex-col gap-[6px] mt-6 sm:mt-8 lg:mt-[35px]">
          {notes.map((note, index) => (
            <p
              key={`note-${index}`}
              className="ml-0 sm:ml-[7px] [font-family:'Roboto',Helvetica] font-light text-black text-sm sm:text-base lg:text-lg tracking-[0] leading-6 sm:leading-7 lg:leading-8"
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
