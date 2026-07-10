import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { SessionData } from "@/lib/types";
import { sessionOptions } from "@/lib/session";
import { harborviewAccount, contacts, callRecord, stageActionItems } from "@/lib/seed-data";
import { readEvents } from "@/lib/kv";
import { deriveSignal } from "@/lib/derive-signal";
import ConsoleHeader from "@/components/console/ConsoleHeader";
import AccountHeader from "@/components/console/AccountHeader";
import SignalPanel from "@/components/console/SignalPanel";
import BuyingGroupMap from "@/components/console/BuyingGroupMap";
import ActivityFeed from "@/components/console/ActivityFeed";
import ExtractedIntelligence from "@/components/console/ExtractedIntelligence";
import EngagementChart from "@/components/console/EngagementChart";
import ArchitectureTab from "@/components/console/ArchitectureTab";
import TabSwitcher from "@/components/console/TabSwitcher";
import DealStageTracker from "@/components/console/DealStageTracker";
import AgentQueue from "@/components/console/AgentQueue";
import MeetingPrepBrief from "@/components/console/MeetingPrepBrief";

export default async function ConsolePage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions);
  if (!session.role) redirect("/");
  if (session.role !== "ae") redirect("/room");

  const events = await readEvents("harborview");
  const signal = deriveSignal(events);

  const intelligenceContent = (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <MeetingPrepBrief/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 18, alignItems: "start" }}>
        <SignalPanel signal={signal}/>
        <AgentQueue/>
      </div>
      <BuyingGroupMap contacts={contacts} events={events}/>
      {/* Activity + Intel: 2-col split */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignItems: "start" }}>
        <ActivityFeed initialEvents={events} contacts={contacts}/>
        <ExtractedIntelligence quotes={callRecord.verbatimQuotes}/>
      </div>
      <EngagementChart events={events} contacts={contacts} assets={[]}/>
    </div>
  );

  return (
    <div className="linegrid" style={{ background: "var(--ae-bg)", color: "var(--ae-ink)", minHeight: "100vh" }}>
      <ConsoleHeader name={session.name}/>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 28px 64px" }}>
        <AccountHeader account={harborviewAccount}/>
        <DealStageTracker
          currentStage={harborviewAccount.pipelineStage}
          stageActionItems={stageActionItems}
        />

        <TabSwitcher
          tabs={["Overview", "Architecture"]}
          intelligenceContent={intelligenceContent}
          architectureContent={<ArchitectureTab/>}
        />
      </div>
    </div>
  );
}
