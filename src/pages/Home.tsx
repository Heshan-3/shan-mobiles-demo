import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Hero } from '../components/home/Hero';
import { LatestArrivals } from '../components/home/LatestArrivals';
import { ShopByBrand } from '../components/home/ShopByBrand';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { TradeInBanner } from '../components/home/TradeInBanner';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { Newsletter } from '../components/home/Newsletter';
import { useScreenInit } from '../useScreenInit';
export function Home() {
  useScreenInit();
  return (
    <>
      <Helmet>
        <title>Shan Mobiles | Premium Mobile Store in Anuradhapura</title>
        <meta
          name="description"
          content="Discover the latest authentic smartphones, expert repairs, and unbeatable trade-in values at Shan Mobiles in Anuradhapura, Sri Lanka." />
        
      </Helmet>

      <div className="flex flex-col w-full">
        <Hero />
        <LatestArrivals />
        <ShopByBrand />
        <WhyChooseUs />
        <TradeInBanner />
        <CustomerReviews />
        <Newsletter />
      </div>
    </>);

}