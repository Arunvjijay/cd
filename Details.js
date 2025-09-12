"use client";
import React from "react";
import PropertyOverview from "./PropertyOverview";
import PropertyDeatils from "./PropertyDeatils";
import VideoReview from "./VideoReview";
import ExtraInfo from "./ExtraInfo";
import Features from "./Features";
import MapboxLocationDetails1 from "./MapboxLocationDetails1";
import FloorPlan from "./FloorPlan";
import Attachments from "./Attachments";
import VirtualTour from "./VirtualTour";
import Banklist from "./Banklist";
import AroundThisHome from "./AroundThisHome";
import LoanCalculator from "./LoanCalculator";
import PropertyNearby from "./PropertyNearby";
import Reviews from "./Reviews";
import Sidebar from "./Sidebar";

export default function Details1({ property }) {
  return (
    <section className="section-property-detail">
      <div className="tf-container">
        <div className="row">
          <div className="col-xl-8 col-lg-8">
            <div className="wg-property box-overview">
              <PropertyOverview property={property} />
            </div>
             <div className="wg-property box-property-detail">
              <ExtraInfo property={property} />
            </div>          
            
              <div className="wg-property single-property-map">
              <MapboxLocationDetails1 property={property} />
            </div>
            {/* <div className="wg-property single-property-map">
              <AroundThisHome property={property} />
            </div>             */}
              <div className="wg-property box-property-detail property-csm-bg">
              <PropertyDeatils property={property} />
            </div>
             <div className="wg-property box-amenities">
              <Features property={property} />
            </div>
             <div className="wg-property box-loan">
              <LoanCalculator property={property} />
            </div>
             <div className="wg-property box-amenities">
              <Banklist property={property} />
            </div>
            <div className="wg-property video">
              <VideoReview property={property} />
            </div>
             <div className="wg-property box-virtual-tour">
              <VirtualTour property={property} />
            </div>          
            {/* <div className="wg-property single-property-floor">
              <FloorPlan property={property} />
            </div> */}
            <div className="wg-property box-attachments">
              <Attachments property={property} />
            </div>
{/*             
            <div className="wg-property single-property-nearby">
              <PropertyNearby />
            </div> */}
            {/* <div className="wg-property mb-0 box-comment">
              <Reviews />
            </div> */}
          </div>
          <div className="col-xl-4 col-lg-4">
            <Sidebar property={property} />
          </div>
        </div>
      </div>
    </section>
  );
}
