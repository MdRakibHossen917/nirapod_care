export function FrequentlyAskedQuestions() {
  return (
    <section id={"FAQs"} className={"faq section-padding"}>
    <div className={"w-embed w-script container"}>
    <div className={"np-faq-shell"}>
    <div className={"np-faq-head"}>
    <p className={"np-faq-eyebrow"}>{"HAVE QUESTIONS?"}</p>
    <h2>{"Frequently Asked Questions"}</h2>
    <p>{"Find answers to common questions about arranging care with Nirapod."}</p>
    </div>
    <div className={"np-faq-list"}>
    <article className={"np-faq-item"}>
    <h3 className={"np-faq-question"}>
    <button type={"button"} id={"np-faq-question-1"} aria-expanded={"true"} aria-controls={"np-faq-answer-1"}>
    <span className={"np-faq-number"}>{"01"}</span>
    <span className={"np-faq-label"}>{"How do I book a caregiver or nurse?"}</span>
    <span className={"np-faq-toggle"} aria-hidden={"true"}>
    </span>
    </button>
    </h3>
    <div className={"np-faq-panel"} id={"np-faq-answer-1"} role={"region"} aria-labelledby={"np-faq-question-1"}>
    <div className={"np-faq-clip"}>
    <p>{"Choose the service you need, provide the required care details, and submit your booking. Nirapod will help connect you with a suitable care professional."}</p>
    </div>
    </div>
    </article>
    <article className={"np-faq-item"}>
    <h3 className={"np-faq-question"}>
    <button type={"button"} id={"np-faq-question-2"} aria-expanded={"true"} aria-controls={"np-faq-answer-2"}>
    <span className={"np-faq-number"}>{"02"}</span>
    <span className={"np-faq-label"}>{"Are Nirapod caregivers and nurses verified?"}</span>
    <span className={"np-faq-toggle"} aria-hidden={"true"}>
    </span>
    </button>
    </h3>
    <div className={"np-faq-panel"} id={"np-faq-answer-2"} role={"region"} aria-labelledby={"np-faq-question-2"}>
    <div className={"np-faq-clip"}>
    <p>{"Yes. Nirapod reviews care professionals before they can provide services through the platform."}</p>
    </div>
    </div>
    </article>
    <article className={"np-faq-item"}>
    <h3 className={"np-faq-question"}>
    <button type={"button"} id={"np-faq-question-3"} aria-expanded={"true"} aria-controls={"np-faq-answer-3"}>
    <span className={"np-faq-number"}>{"03"}</span>
    <span className={"np-faq-label"}>{"Can I book care for a family member?"}</span>
    <span className={"np-faq-toggle"} aria-hidden={"true"}>
    </span>
    </button>
    </h3>
    <div className={"np-faq-panel"} id={"np-faq-answer-3"} role={"region"} aria-labelledby={"np-faq-question-3"}>
    <div className={"np-faq-clip"}>
    <p>{"Yes. You can add family members to your account and book caregiver, nursing, or hospital assistance services for them."}</p>
    </div>
    </div>
    </article>
    <article className={"np-faq-item"}>
    <h3 className={"np-faq-question"}>
    <button type={"button"} id={"np-faq-question-4"} aria-expanded={"true"} aria-controls={"np-faq-answer-4"}>
    <span className={"np-faq-number"}>{"04"}</span>
    <span className={"np-faq-label"}>{"How can I track my booking status?"}</span>
    <span className={"np-faq-toggle"} aria-hidden={"true"}>
    </span>
    </button>
    </h3>
    <div className={"np-faq-panel"} id={"np-faq-answer-4"} role={"region"} aria-labelledby={"np-faq-question-4"}>
    <div className={"np-faq-clip"}>
    <p>{"You can check your booking progress directly from the Nirapod app, including confirmation, caregiver assignment, and service updates."}</p>
    </div>
    </div>
    </article>
    </div>
    </div>
    </div>
    </section>
  );
}
