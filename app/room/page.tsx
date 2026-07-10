import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SessionData } from "@/lib/types";
import { sessionOptions } from "@/lib/session";
import { salesRoomData } from "@/lib/seed-data";
import SalesRoomHeader from "@/components/room/SalesRoomHeader";
import HeroSection from "@/components/room/HeroSection";
import { WhyAccountIQSection } from "@/components/room/WhyAccountIQSection";
import ResourceCards from "@/components/room/ResourceCards";
import SocialProofStrip from "@/components/room/SocialProofStrip";
import ActionPlan from "@/components/room/ActionPlan";
import PricingModule from "@/components/room/PricingModule";
import CTASection from "@/components/room/CTASection";

const DIVIDER = <div style={{ height: 1, background: "var(--sr-line)" }}/>;

export default async function SalesRoomPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.role) redirect("/");
  if (session.role !== "customer") redirect("/console");

  const { headline, subhead, contentAssets, actionItems, socialProof } = salesRoomData;

  return (
    <div className="dotgrid" style={{ background: "var(--sr-bg)", color: "var(--sr-ink)", minHeight: "100vh" }}>
      <SalesRoomHeader name={session.name}/>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 32px" }}>
        <HeroSection headline={headline} subhead={subhead}/>
        {DIVIDER}
        <WhyAccountIQSection/>
        {DIVIDER}
        <ResourceCards assets={contentAssets}/>
        {DIVIDER}
        <SocialProofStrip logos={socialProof.logos}/>
        {DIVIDER}
        <ActionPlan items={actionItems}/>
        {DIVIDER}
        <PricingModule/>
        <CTASection/>
      </div>
    </div>
  );
}
