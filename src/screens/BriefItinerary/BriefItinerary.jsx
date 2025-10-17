import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Separator } from "../../components/ui/separator";
import { ContentWrapperSection } from "./sections/ContentWrapperSection";
import { CustomerReviewsSection } from "./sections/CustomerReviewsSection";
import { FAQsSection } from "./sections/FAQsSection";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection";
import { FooterLinksSection } from "./sections/FooterLinksSection";
import { MainContentSection } from "./sections/MainContentSection";
import { MainHeaderSection } from "./sections/MainHeaderSection";
import { NewsletterSubscriptionSection } from "./sections/NewsletterSubscriptionSection";
import { ProductListSection } from "./sections/ProductListSection";
import { PromotionsSection } from "./sections/PromotionsSection";
import { RelatedProductsSection } from "./sections/RelatedProductsSection";
import { SiteNavigationSection } from "./sections/SiteNavigationSection";
import { SocialMediaLinksSection } from "./sections/SocialMediaLinksSection";

const travelDetails = [
  { label: "Departure From", value: "123456" },
  { label: "Departure", value: "123456" },
  { label: "Arrival", value: "123456" },
  { label: "Destination", value: "123456" },
  { label: "No. Of Travellers", value: "4" },
];

const CompanyFooter = ({ imageSrc }) => (
  <div className="w-full max-w-[1176px] mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row items-start lg:items-start lg:justify-between gap-6 sm:gap-8 py-6">
      <div className="flex flex-col gap-3 w-full lg:w-auto">
        <div className="[font-family:'Roboto',Helvetica] font-bold text-black text-lg sm:text-xl tracking-[0] leading-8">
          Vigovia Tech Pvt. Ltd
        </div>
        <div className="[font-family:'Roboto',Helvetica] font-normal text-black text-base sm:text-xl tracking-[0] leading-6 sm:leading-8 max-w-full lg:max-w-[374px]">
          Registered Office: Hd-109 Cinnabar Hills, Links Business Park,
          Karnataka, India.
        </div>
      </div>

      <div className="flex flex-col gap-2 [font-family:'Roboto',Helvetica] font-normal text-black text-base sm:text-xl tracking-[0] leading-6 sm:leading-8 w-full lg:w-auto">
        <div>
          <span className="font-bold">Phone</span>
          <span>: +91-9504061112</span>
        </div>
        <div className="break-all sm:break-normal">
          <span className="font-bold">Email Id</span>
          <span>: Utkarsh@vigovia.com</span>
        </div>
        <div>
          <span className="font-bold">Cin</span>
          <span>: U79110ka2024ptc191890</span>
        </div>
      </div>

      <div className="relative w-[180px] sm:w-[230px] h-[90px] sm:h-[113px] overflow-hidden flex-shrink-0 mx-auto lg:mx-0">
        <div className="absolute -top-2.5 left-px w-[240px] sm:w-[301px] h-[88px] sm:h-[110px]">
          <div className="absolute top-[calc(50.00%_-_44px)] sm:top-[calc(50.00%_-_55px)] left-[calc(50.00%_-_120px)] sm:left-[calc(50.00%_-_150px)] w-[244px] sm:w-[305px] h-[88px] sm:h-[110px] flex flex-col gap-[3.8px] sm:gap-[4.8px]">
            <div className="-ml-1 h-[69px] sm:h-[86px] w-[240px] sm:w-[300.52px] self-center [text-shadow:1.31px_1.75px_0.92px_#00000087] [font-family:'Red_Rose',Helvetica] font-normal text-transparent text-[55px] sm:text-[68.6px] tracking-[0] leading-[normal]">
              <span className="text-[#321e5d]">vi</span>
              <span className="text-[#936fe0]">go</span>
              <span className="text-[#321e5d]">via</span>
            </div>
            <div className="ml-[8px] sm:ml-[10.1px] w-[88px] sm:w-[110px] h-[15px] sm:h-[19px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] text-[11.4px] sm:text-[14.3px] tracking-[0.17px] sm:tracking-[0.21px] leading-[normal]">
              PLAN.PACK.GO
            </div>
          </div>
          <img
            className="absolute top-[71px] sm:top-[89px] left-[94px] sm:left-[118px] w-[64px] sm:w-20 h-[17px] sm:h-[21px]"
            alt="Group"
            src={imageSrc}
          />
        </div>
        <img
          className="absolute w-[18.58%] h-[43.37%] top-[54.27%] left-[81.07%]"
          alt="Vector"
          src="/vector.svg"
        />
      </div>
    </div>
  </div>
);

export const BriefItinerary = () => {
  return (
    <div className="bg-white w-full min-h-screen flex flex-col">
      <section className="relative w-full flex flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-[1207px]">
          {/* Logo positioned at top */}
          <div className="relative w-full flex justify-center pt-4 sm:pt-6 md:pt-8 pb-12 sm:pb-16 md:pb-20 z-10">
            <div className="relative w-[210px] sm:w-[240px] md:w-[265px] h-[104px] sm:h-[117px] md:h-[130px] overflow-hidden">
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
          </div>

          {/* Hero gradient section with content */}
          <div className="relative w-full max-w-[1207px] mx-auto">
            <div className="rounded-[30px] bg-[linear-gradient(90deg,rgba(75,161,235,1)_0%,rgba(147,111,224,1)_100%)] py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="[font-family:'Poppins',Helvetica] font-medium text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0] leading-tight sm:leading-8 mb-4 sm:mb-5 md:mb-6">
                  Hi, Rahul!
                </h2>
                <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[0] leading-tight sm:leading-8 mb-3 sm:mb-4 md:mb-5">
                  Singapore Itinerary
                </h1>
                <p className="[font-family:'Poppins',Helvetica] font-medium text-white text-xl sm:text-2xl md:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8 mb-5 sm:mb-6 md:mb-7">
                  6 Days 5 Nights
                </p>
                
                {/* Icon row */}
                <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
                  <img src="/group-1618874084.png" alt="Travel icons" className="h-6 sm:h-7 md:h-8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full flex flex-col items-center py-4 sm:py-6 md:py-8 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1207px]">
          <Card className="bg-white rounded-[30px] border border-[#541b9b] w-full">
            <CardContent className="p-4 sm:p-5 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                {travelDetails.map((detail, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center sm:justify-start [font-family:'Roboto',Helvetica] font-normal text-base sm:text-lg lg:text-xl tracking-[0] leading-6 sm:leading-8"
                  >
                    <span className="font-bold text-black">
                      {detail.label}:
                    </span>
                    <span className="text-black ml-2">{detail.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="max-w-[1207px] mx-auto" />

      <ContentWrapperSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <MainContentSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <ProductListSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <CompanyFooter imageSrc="/group-111-4.png" />

      <Separator className="w-full" />

      <MainHeaderSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <FeaturedProductsSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <PromotionsSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <CompanyFooter imageSrc="/group-111-2.png" />

      <Separator className="w-full" />

      <FAQsSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <CustomerReviewsSection />

      <RelatedProductsSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <CompanyFooter imageSrc="/group-111-3.png" />

      <Separator className="max-w-[1207px] mx-auto" />

      <NewsletterSubscriptionSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <section className="w-full py-4 sm:py-6 md:py-8">
        <div className="max-w-[1207px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="[font-family:'Roboto',Helvetica] font-bold text-transparent text-2xl sm:text-3xl lg:text-[34px] tracking-[0] leading-tight sm:leading-8 mb-3 sm:mb-4">
            <span className="text-black">Terms and </span>
            <span className="text-[#670098]">Conditions</span>
          </h2>
          <a
            href="#"
            className="[font-family:'Roboto',Helvetica] font-medium text-[#2f80ed] text-lg sm:text-xl lg:text-[26px] tracking-[0] leading-6 sm:leading-8 underline break-words"
          >
            View all terms and conditions
          </a>
        </div>
      </section>

      <Separator className="max-w-[1207px] mx-auto" />

      <CompanyFooter imageSrc="/group-111-3.png" />

      <Separator className="max-w-[1207px] mx-auto" />

      <SocialMediaLinksSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <FooterLinksSection />

      <Separator className="max-w-[1207px] mx-auto" />

      <section className="w-full py-8 sm:py-10 md:py-12">
        <div className="max-w-[449px] mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-3xl sm:text-4xl md:text-5xl tracking-[0.72px] [font-family:'Red_Hat_Text',Helvetica] font-medium text-[#321e5d] leading-[normal] mb-6 sm:mb-8">
            PLAN.PACK.GO!
          </h3>
          <Button className="bg-[#541b9b] hover:bg-[#541b9b]/90 text-white rounded-[52px] h-[60px] sm:h-[73px] px-8 sm:px-12 md:px-16 [font-family:'Roboto',Helvetica] font-semibold text-xl sm:text-2xl md:text-[26px]">
            Book Now
          </Button>
        </div>
      </section>

      <div className="py-32 sm:py-40 md:py-52"></div>

      <Separator className="max-w-[1207px] mx-auto" />

      <CompanyFooter imageSrc="/group-111-5.png" />
    </div>
  );
};
