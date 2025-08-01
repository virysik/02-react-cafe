import { useState } from "react";
import CafeInfo from "../cafeinfo/CafeInfo";
import VoteOptions from "../voteoptions/VoteOptions";
import VoteStats from "../votestats/VoteStats";
import Notification from "../notification/Notification";
import css from "./App.module.css";
import type { Votes, VoteType } from "../types/votes";

function App() {
  const initVotes = { good: 0, neutral: 0, bad: 0 };
  const [votes, setVotes] = useState<Votes>(initVotes);
  const handleVote = (type: VoteType) => {
    setVotes({ ...votes, [type]: votes[type] + 1 });
  };
  const resetVotes = () => {
    setVotes(initVotes);
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;
  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;
  const canReset = totalVotes > 0;

  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={resetVotes}
        canReset={canReset}
      />
      {totalVotes > 0 ? (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}

export default App;
