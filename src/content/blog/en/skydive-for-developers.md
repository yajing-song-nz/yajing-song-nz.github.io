---
title: "When AI Works by Watching the Screen: A Developer's Thoughts on Skydive"
description: "It got faster, and that part is easy to understand. What I really want to work out is how it changes testing, safety design and the interfaces we build."
pubDate: 2026-12-29
tags: [AI Agent, Computer Use, Software Testing, Accessibility]
---

My day-to-day work is building AI assistants: a user says something, and the AI calls backend APIs to get it done. So when I saw Skydive, I noticed the speed, but I also kept thinking about something else. It takes a completely different path from ours. Where does that path lead?

Skydive is a feature in the ChatGPT desktop app. You speak or type, and it watches the screen and operates the computer for you, much as a person would.

## Behind the speed is a different way of working

Computer Use used to be like watching a slideshow: take a screenshot, think, click, take the next one. Whatever happened between two screenshots, it didn't know. A pop-up that flashed and vanished, a page that was only half loaded: it could miss them all.

Skydive watches a continuous live view, and keeps watching while it acts. According to OpenAI, on one computer-use benchmark the time per task dropped from about 11 minutes to about 2.

What matters more to me than the speed is that it can now see the **process**. A lot of software problems hide there: a button that does nothing for several seconds, a loading spinner that never stops, a message that disappears before anyone can read it. Screenshots alone won't show you any of that.

## Should AI use the API or the interface?

The assistants I work on use APIs. What each operation is called, what it needs and who is allowed to use it are all written down in advance. The benefit is control, and when something goes wrong, we can trace it. The cost is that someone has to prepare every API. If nobody has, the AI can't use it.

Skydive uses the interface. If a person can click it, Skydive has a chance of clicking it too, and nobody has to prepare an API first. Many older systems have no API, or will never reach the top of anyone's list to get one. For them, this may be the only realistic option.

But interfaces are made for people, and many of the rules aren't written on them. If a button says "Submit", does it save a draft or actually send something? People work it out from experience and context. AI can only guess.

So I think the two paths will exist side by side. Work that is important, repeated often or costly to get wrong should still go through APIs. Odd jobs that cross several apps, the kind nobody will ever build an integration for, are a better fit for the interface.

## It can help me test, but it can't judge for me

While testing an AI assistant, I once ran into this problem: the AI's answer included a link card you could click. When I closed the conversation and opened it again, the text was still there, but the card was gone. The answer still said "link provided", yet there was nothing on the page to click.

You only find this kind of problem by actually sitting in front of the page, then closing and reopening it the way a user would. This is also what I look forward to most with Skydive. The MacStories author also suggests that models able to see and hear the screen may one day be a real help to developers with testing and debugging.

I do have two concerns, though.

First, **it may take a different route each time**. Automated tests are valuable because they are repeatable: if a test passed yesterday and fails today, something has changed in the code. If whoever is doing the clicking takes a new route every time, then when a test fails, I first have to work out whether the product is broken or the AI went the wrong way. So I would let it explore and help me find problems, then turn those problems into fixed tests.

Second, **"it can be completed" is not the same as "it is easy to use"**. AI is very patient. It can work through a long, winding flow step by step and then report success. A real user might have given up at step three. Where people get confused, and where they start to feel uneasy, still takes a person to judge.

I ran into this myself while writing this post. I was using a model to help me build something, and at the end it told me: 60 tests, all passed, with twenty to thirty thousand records used along the way. I was excited and ready to push it to our test environment. Then I looked at the answers it was actually giving, and something was off.

You couldn't quite call them wrong. Every question got an answer. But the answers were convoluted and full of things the user never asked about, and some sentences even I couldn't make sense of. For example, when a user asked how many days had no earnings, it said June 3 to August 7, then added that this period fell between June 2 and August 8. That is true, and completely useless to the user.

"All passed" only means it met the requirements written into the tests. If no test checks whether a user can understand the answer, the report won't warn me either. So when AI says the tests are right, I can't simply take its word for it. I need to look at what it actually tested, then try it myself: ask a few questions as a user would, and read the answers from start to finish.

## The faster it gets, the more it needs to slow down where it counts

Before sending a message or permanently deleting a file, Skydive pauses for a few seconds so you can take a look. MacStories reports that actions such as deleting files in bulk are slowed down or even refused.

I agree with this design, but I also think a pause of a few seconds is only a start.

When AI was slow, people had time to watch it and could call a stop at any point. Now it can finish a whole series of actions very quickly, and by the time I react, it may already be done. The protection of having "a person watching" gets weaker as the speed goes up.

People also get used to things. Show too many confirmation boxes, and everyone starts clicking through without reading. So what matters is **where it stops**. If an action can be undone, try not to interrupt. If it can't, always stop, and spell out the consequences. "Are you sure you want to continue?" helps nobody. "This will permanently delete 36 files" does.

The last line of defence shouldn't sit only with the AI, either. If an action is truly dangerous, the software itself should block it, whether a person or an AI is pressing the button.

## Interfaces will have two kinds of users

This is the part I have thought about most.

The MacStories author believes Skydive could let people with visual or motor impairments use a computer freely, without giving up speed or efficiency. For me, using my voice is a small convenience. For them, it could decide whether they can do something on their own at all.

But I don't want it to become an excuse for developers: "AI can click for them, so we can skip accessibility." AI makes mistakes, and not everyone can afford it or is able to use it.

The two goals also point in the same direction. Buttons that say what they do, errors that explain what went wrong, important information that doesn't rely on colour alone: these help people who use screen readers, and they also make AI less likely to click the wrong thing. A clear interface is good for everyone.

## Closing thoughts

Watching AI operate a computer by itself, I also wonder: what will I still be needed for?

After writing this, and thinking back to those 60 tests that "all passed", I'm a little clearer. AI will keep getting faster at clicking buttons, working through flows and running tests. But in the end, products are for people. Putting people first is the part that can't change.

So the final check still belongs to a person. When the tests pass, someone has to verify that they tested the right things. When a feature is finished, someone has to actually use it. And someone has to decide which steps must always stop and who is responsible when something goes wrong, then take on that responsibility.

There isn't just one kind of user, either. Some know the system well, some are using it for the first time, some rely on a screen reader, and some just want a quick answer. A test report won't directly tell me how to make it easy for all of them, and that is where I should put the most thought.

AI can tell me "all passed". Whether it is actually good to use, I have to see for myself, from the user's side.

## References

- [OpenAI: Meet Skydive](https://openai.com/index/meet-skydive/)
- [MacStories' coverage of Skydive](https://www.macstories.net/stories/openais-skydive-redefines-computer-use-again/)
