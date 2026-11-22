import React, { useState } from "react"
import {
  Code2,
  Users,
  AlertCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  Sparkles,
  Lightbulb,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export function QuestionBank({ questionBank, onPracticeQuestion }) {
  const [activeTab, setActiveTab] = useState("technical")
  const [expandedAnswers, setExpandedAnswers] = useState({})

  if (!questionBank) {
    return (
      <div className="p-12 text-center text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)]">
        No question bank generated yet. Select a target job to fetch curated interview questions.
      </div>
    )
  }

  const technical = questionBank.technical_questions || []
  const behavioral = questionBank.behavioral_questions || []
  const gap = questionBank.gap_questions || []
  const tips = questionBank.preparation_tips || []

  const toggleAnswer = (id) => {
    setExpandedAnswers((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const renderQuestionCard = (q, index, typeIcon, typeColor) => {
    const isExpanded = !!expandedAnswers[q.id]
    const Icon = typeIcon

    return (
      <Card key={q.id || index} className="border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/40 transition-all shadow-sm">
        <CardContent className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="font-mono text-xs font-bold text-[var(--color-text-secondary)]">{q.id || `Q-${index + 1}`}</span>
              <Badge variant="outline" className="text-[var(--color-text-secondary)] capitalize text-[10px] border-[var(--color-border)]">
                {q.difficulty || "Senior"} Level
              </Badge>
              {q.target_skill && (
                <Badge variant="primary" className="text-[10px]">
                  {q.target_skill}
                </Badge>
              )}
              {(q.source || q.origin) && (
                <Badge
                  variant="outline"
                  className={`text-[10px] ${
                    q.source === "retrieved" || q.origin === "retrieved"
                      ? "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/30"
                      : "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/30"
                  }`}
                >
                  {q.source === "retrieved" || q.origin === "retrieved"
                    ? "Corpus Retrieved"
                    : "Rule-Based Fallback"}
                </Badge>
              )}
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => onPracticeQuestion && onPracticeQuestion(q)}
              className="text-xs bg-[var(--color-surface-secondary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)] text-[var(--color-text-primary)] border border-[var(--color-border)]"
            >
              <PlayCircle className="h-3.5 w-3.5 mr-1" />
              Practice in Terminal
            </Button>
          </div>

          <div>
            <h4 className="text-base font-semibold text-[var(--color-text-primary)] leading-relaxed">{q.question}</h4>
          </div>

          {q.why_asked && (
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)]">
              <HelpCircle className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[var(--color-text-primary)]">Interviewer Intent: </strong>
                <span>{q.why_asked}</span>
              </div>
            </div>
          )}

          {/* Sample Answer Collapsible */}
          {q.sample_answer && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleAnswer(q.id)}
                className="flex items-center gap-1.5 text-xs text-[var(--color-link)] hover:text-[var(--color-primary-hover)] font-medium cursor-pointer"
              >
                <span>{isExpanded ? "Hide Model Response" : "Show Model Response & Rubrics"}</span>
                {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              {isExpanded && (
                <div className="mt-3 p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-primary)] space-y-3 animate-in fade-in duration-150">
                  <div>
                    <h5 className="font-semibold text-[var(--color-success)] mb-1">Target Model Answer:</h5>
                    <p className="leading-relaxed text-[var(--color-text-primary)]">{q.sample_answer}</p>
                  </div>

                  {q.evaluation_criteria && q.evaluation_criteria.length > 0 && (
                    <div className="pt-2 border-t border-[var(--color-border)]">
                      <h5 className="font-semibold text-[var(--color-text-secondary)] mb-1">Key Rubric Signals Looked For:</h5>
                      <ul className="list-disc list-inside space-y-1 text-[var(--color-text-secondary)]">
                        {q.evaluation_criteria.map((crit, cIdx) => (
                          <li key={cIdx}>{crit}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Tab Navigation for Question Categories */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 w-full sm:w-auto">
          <TabsTrigger value="technical" className="text-xs">
            <Code2 className="h-3.5 w-3.5 mr-1.5 text-[var(--color-primary)]" />
            Technical Architecture ({technical.length})
          </TabsTrigger>
          <TabsTrigger value="behavioral" className="text-xs">
            <Users className="h-3.5 w-3.5 mr-1.5 text-[var(--color-primary)]" />
            STAR Behavioral ({behavioral.length})
          </TabsTrigger>
          <TabsTrigger value="gap" className="text-xs">
            <AlertCircle className="h-3.5 w-3.5 mr-1.5 text-[var(--color-error)]" />
            Skill-Gap Probing ({gap.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="technical" className="space-y-4 pt-2">
          {technical.length > 0 ? (
            technical.map((q, idx) => renderQuestionCard(q, idx, Code2, "burgundy"))
          ) : (
            <p className="text-xs text-[var(--color-text-secondary)] italic">No technical questions generated.</p>
          )}
        </TabsContent>

        <TabsContent value="behavioral" className="space-y-4 pt-2">
          {behavioral.length > 0 ? (
            behavioral.map((q, idx) => renderQuestionCard(q, idx, Users, "burgundy"))
          ) : (
            <p className="text-xs text-[var(--color-text-secondary)] italic">No behavioral questions generated.</p>
          )}
        </TabsContent>

        <TabsContent value="gap" className="space-y-4 pt-2">
          {gap.length > 0 ? (
            gap.map((q, idx) => renderQuestionCard(q, idx, AlertCircle, "red"))
          ) : (
            <p className="text-xs text-[var(--color-text-secondary)] italic">No gap-probing questions generated.</p>
          )}
        </TabsContent>
      </Tabs>

      {/* Preparation Tips Card */}
      {tips.length > 0 && (
        <Card className="border-[var(--color-border)] bg-[var(--color-surface-secondary)]">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2 text-[var(--color-text-primary)]">
              <Lightbulb className="h-4 w-4 text-[var(--color-primary)]" />
              Strategic Interview Execution Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-xs text-[var(--color-text-primary)]">
              {tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[var(--color-text-secondary)] font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
