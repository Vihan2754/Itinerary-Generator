import React from "react";

export const SiteNavigationSection = () => {
  return (
    <section className="relative w-full flex flex-col items-center px-4 sm:px-6 lg:px-8">
      <div className="relative w-full max-w-[1207px] h-[280px] sm:h-[350px] md:h-[439px]">
        <div className="absolute top-[95px] sm:top-[120px] md:top-[150px] left-0 right-0 h-[185px] sm:h-[230px] md:h-[289px] rounded-[20px] sm:rounded-[25px] md:rounded-[30px] bg-[linear-gradient(90deg,rgba(75,161,235,1)_0%,rgba(147,111,224,1)_100%)]" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[210px] sm:w-[240px] md:w-[265px] h-[104px] sm:h-[117px] md:h-[130px] overflow-hidden">
          <div className="absolute top-[-9px] sm:top-[-10px] md:top-[-11px] left-px w-[275px] sm:w-[310px] md:w-[346px] h-[101px] sm:h-[113px] md:h-[126px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[278px] sm:w-[314px] md:w-[350px] h-[101px] sm:h-[113px] md:h-[126px] flex flex-col gap-[4.4px] sm:gap-[4.9px] md:gap-[5.5px]">
              <div className="-ml-1 h-[79px] sm:h-[89px] md:h-[99px] w-[274.8px] sm:w-[310.3px] md:w-[345.74px] self-center [text-shadow:1.51px_2.01px_1.06px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[63px] sm:text-[71px] md:text-[79px] tracking-[0] leading-[normal]">
                <span className="text-[#321e5d]">vi</span>
                <span className="text-[#936fe0]">go</span>
                <span className="text-[#321e5d]">via</span>
              </div>

              <div className="ml-[9.2px] sm:ml-[10.4px] md:ml-[11.6px] w-[101px] sm:w-[114px] md:w-[127px] h-[17.5px] sm:h-[19.7px] md:h-[22px] text-[13.1px] sm:text-[14.8px] md:text-[16.5px] tracking-[0.2px] sm:tracking-[0.22px] md:tracking-[0.25px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal]">
                PLAN.PACK.GO
              </div>
            </div>

            <img
              className="absolute top-[81px] sm:top-[91px] md:top-[102px] left-[108px] sm:left-[122px] md:left-[136px] w-[73px] sm:w-[82px] md:w-[92px] h-[19px] sm:h-[21.5px] md:h-6"
              alt="Group"
              src="/group-111.png"
            />
          </div>

          <img
            className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
            alt="Vector"
            src="/vector-4.svg"
          />
        </div>

        <img
          className="absolute top-[252px] sm:top-[315px] md:top-[392px] left-1/2 -translate-x-1/2 w-[180px] sm:w-[205px] md:w-[230px] h-[26px] sm:h-[29px] md:h-8"
          alt="Group"
          src="/group-1618874084.png"
        />
      </div>
    </section>
  );
};
