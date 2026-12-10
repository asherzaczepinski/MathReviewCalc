import { practiceFor, topicAnchor } from "@/content";
import type { Topic } from "@/content/types";
import { DataTable } from "./DataTable";
import { M } from "./M";
import { StepReveal } from "./StepReveal";
import { TopicPractice } from "./TopicPractice";

export function TopicSection({ topic, unit }: { topic: Topic; unit: number }) {
  return (
    <section id={topicAnchor(topic.id)} className="topic">
      <header className="topic-head">
        <span className="topic-id">{topic.id}</span>
        <div>
          <p className="topic-kicker">
            Unit {unit} · Topic {topic.id}
            {topic.bcOnly && <span className="tag bc">BC only</span>}
          </p>
          <h2 className="topic-title">{topic.title}</h2>
        </div>
      </header>

      <M as="p" className="topic-summary">
        {topic.summary}
      </M>

      <div className="topic-grid">
        <div className="keys">
          <h3 className="mini">Remember</h3>
          <ul>
            {topic.keyIdeas.map((k, i) => (
              <M as="li" key={i}>
                {k}
              </M>
            ))}
          </ul>
        </div>
        <div className="trap">
          <h3 className="mini">Watch out</h3>
          <M as="p">{topic.trap}</M>
        </div>
      </div>

      <div className="example">
        <h3 className="mini">Worked example</h3>
        <M as="div" className="example-prompt">
          {topic.example.prompt}
        </M>
        {topic.example.table && <DataTable table={topic.example.table} />}
        <StepReveal steps={topic.example.steps} label="Show me how to do it" />
      </div>

      <TopicPractice questions={practiceFor(topic.id, true)} />
    </section>
  );
}
