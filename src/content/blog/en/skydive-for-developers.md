---
title: "When AI Works by Watching the Screen: A Developer's Thoughts on Skydive"
description: "AI is getting faster at operating computers, and the tests can all pass. But how do we know it got things right and made life easier for users? My thoughts on APIs, testing, safety and interfaces."
pubDate: 2026-12-29
tags: [AI Agent, Computer Use, Software Testing, Accessibility]
---

My day-to-day work is building AI assistants: a user says something, and the AI calls backend APIs to get it done. So when I saw Skydive, I noticed the speed, but I also kept thinking about something else. It takes a completely different path from ours. Where does that path lead?

Skydive is a feature in the ChatGPT desktop app. You speak or type, and it watches the screen and operates the computer for you, much as a person would.

## Behind the speed is a different way of working

Computer Use used to be like watching a slideshow: take a screenshot, think, click, take the next one. Whatever happened between two screenshots, it didn't know.

Skydive watches a continuous live view, and keeps watching while it acts. According to OpenAI, on the OSWorld 2.1 computer-use benchmark, the time per task dropped from about 11 minutes to about 2.

What matters more to me than the speed is that it can now see the **process**. A lot of software problems hide there: a button that does nothing for several seconds, a loading spinner that never stops, a message that disappears before anyone can read it. With screenshots alone, these are easy to miss.

## Should AI use the API or the interface?

The assistants I work on use APIs. What each operation is called, what it needs and who is allowed to use it are all written down in advance. The benefit is control, and when something goes wrong, we can trace it. The cost is that someone has to prepare every API. If nobody has, the AI can't use it.

Skydive uses the interface. If a person can click it, Skydive has a chance of clicking it too. Many older systems have no API, or will never reach the top of anyone's list to get one. For them, this may be the only realistic option.

But interfaces are made for people, and many of the rules aren't written on them. If a button says "Submit", does it save a draft or actually send something? An API puts that in its definition. With an interface, you often have to guess from experience.

So I think the two paths will exist side by side, and the choice mostly comes down to three questions: **how costly is a mistake, how often is the task repeated, and do we need a clear record afterwards?** If mistakes are expensive, the task is frequent or a record is required, use the API. Odd jobs that cross several apps, the kind nobody will ever build an integration for, are a better fit for the interface.

## It can help me test, but it can't judge for me

While testing an AI assistant, I once ran into this problem: the AI's answer included a link card you could click. When I closed the conversation and opened it again, the text was still there, but the card was gone. The answer still said "link provided", yet there was nothing on the page to click.

You only find this kind of problem by closing and reopening the conversation the way a user would. This is also what I look forward to most with Skydive. The MacStories author also suggests that models able to see and hear the screen may one day be a real help to developers with testing and debugging.

But it may take a different route each time, and automated tests are valuable precisely because they are repeatable. If the route keeps changing, then when a test fails, I first have to work out whether the product is broken or the AI went the wrong way. So I would split the work like this: **let AI explore, then turn each problem it finds into a test with fixed steps**. Exploration finds new problems. Fixed tests stop old ones from coming back.

There is something more important, too: "it can be completed" is not the same as "it is good to use".

## 60 tests passed, and users still couldn't understand the answer

Something happened while I was writing this post. I was using a model to help me build something, and it told me: 60 tests, all passed. I was excited and ready to push it to our test environment, but first I took a look at the answers it was giving users, and something was off. They looked like this (the dates are made up):

> **User**: How many days had no earnings?
>
> **AI**: March 5 to March 12, a period that falls between March 4 and March 13.

The dates aren't wrong. But anyone reading that would only ask: so how many days is it?

One sentence would have been enough: "8 days, from March 5 to March 12."

It sent me back to a more basic question: why are we building this AI at all?

For the company, it is meant to take work off the support and operations teams. For users, it means no queue and no waiting for someone to reply. They ask, and they get an answer right away. If the answer makes no sense, users have to keep asking follow-up questions, and in the end they still have to go and find a person. The support team has no less work, and users are less satisfied than before. The tests have passed, but the reason for building it is gone.

Tests only check what we ask them to check. So after "all passed", the first thing I need to ask is: **are we checking what users actually care about?**

If I were setting the standard again, I would break "a good answer" into four levels:

1. **Accurate**: numbers and dates match the data in the system. Code can check this.
2. **Direct**: if the question is "how many days", the first sentence should give the number. Most of this can be written as rules, too.
3. **Concise**: leave out what the user didn't ask for. Another model can score this, but it will get some wrong, so a person needs to check samples.
4. **Useful**: after reading it, the user doesn't need to ask again. Before release, a person has to try it. After release, we can look at how many users ask follow-up questions and how many end up with a human agent.

The further down the list, the harder it is to automate, and the closer it gets to why we are building the product.

So the last step has to be testing it by hand myself: be the user who is waiting for an answer, go through the questions one by one, and see whether I would be satisfied with what comes back. If even I have to read it twice, it isn't done yet.

## The faster it gets, the more it needs to slow down where it counts

Before sending a message or permanently deleting a file, Skydive pauses for a few seconds so you can take a look. MacStories reports that actions such as deleting files in bulk are slowed down or even refused.

I agree with this design, but I also think a pause of a few seconds is only a start.

When AI was slow, people had time to watch it and could call a stop at any point. Now it can finish a whole series of actions very quickly, and by the time I react, it may already be done. The protection of having "a person watching" gets weaker as the speed goes up.

People also get used to things. Show too many confirmation boxes, and everyone starts clicking through without reading. So what matters is **where it stops**. If an action can be undone, try not to interrupt. If it can't, always stop, and spell out the consequences. "Are you sure you want to continue?" helps nobody. "This will permanently delete 36 files" does.

The last line of defence can't sit only with the AI, either. I work around payment systems, so there is one situation I worry about in particular: the AI clicks "Pay", the page doesn't respond, it assumes the click didn't register, and it clicks again. People do this too, but AI does it faster. Telling it to "be careful" is not the answer. The system itself has to recognise that this is the same request and process it only once. The same goes for permissions and amount limits: the system should enforce them, whether a person or an AI is pressing the button.

## Interfaces will have two kinds of users

The MacStories author believes Skydive could let people with visual or motor impairments use a computer freely, without giving up speed or efficiency. For me, using my voice is a small convenience. For them, it could decide whether they can do something on their own at all.

But I don't want it to become an excuse for developers: "AI can click for them, so we can skip accessibility." AI makes mistakes, and not everyone can afford it or is able to use it.

The two goals also point in the same direction. MacStories notes that earlier computer-use agents relied on the system's accessibility information (the Accessibility tree) as well as screenshots, and screen readers depend on the same kind of information. Buttons with clear names, errors that explain what went wrong, states that don't rely on colour alone: these help people who use screen readers, and they also make AI less likely to click the wrong thing.

## Closing thoughts

Watching AI operate a computer by itself, I also wonder: what will I still be needed for?

After writing this, I'm a little clearer. AI will keep getting faster at clicking buttons, working through flows and running tests. My job is to decide what "done well" means: which tasks we can hand over, which step must always stop, what standard we check against, and who is responsible when something goes wrong.

Technology will keep changing, but products are still for people. Putting people first can't change. For me, it comes down to that last step: before it reaches users, use it myself from start to finish, the way they would.

## References

- [OpenAI: Meet Skydive](https://openai.com/index/meet-skydive/)
- [MacStories' coverage of Skydive](https://www.macstories.net/stories/openais-skydive-redefines-computer-use-again/)
