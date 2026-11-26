# Nanosocials website changes, November 2026

**Nov 19, 2026 · Tolu A.**

Hi Eni,

This list covers nanosocials.com as it was live on 19 November 2026. Part one is the five changes Ikenna asked for. Part two is everything else that turned up in a full pass of the site (home, brands, creators, about, contact, blog), ordered so the accuracy problems get fixed first.

---

## Part one: requested changes

### 1. "Open a campaign" becomes "Create a campaign" everywhere

| Where | Current | New |
|---|---|---|
| Top nav button, every page | OPEN A CAMPAIGN | CREATE A CAMPAIGN |
| Homepage hero button | OPEN A CAMPAIGN | CREATE A CAMPAIGN |
| Homepage, How it works, step 01 | OPEN A CAMPAIGN | CREATE A CAMPAIGN |
| Homepage, "Nano changes the order" paragraph | A brand opens a campaign and sets the brief. | A brand creates a campaign and sets the brief. |
| Homepage closing block, button | OPEN YOUR FIRST CAMPAIGN | CREATE YOUR FIRST CAMPAIGN |
| Homepage closing block, subline | Open a campaign, pick your creators... | Create a campaign, pick your creators... |
| /brands hero button and closing button | OPEN A CAMPAIGN | CREATE A CAMPAIGN |
| Contact page, quote box button | OPEN CAMPAIGN LAUNCHER | CREATE A CAMPAIGN |
| Footer paragraph, every page | Brands open campaigns, creators run them... | Brands create campaigns, creators run them... |
| Browser tab title and share previews (title, og:title, twitter:title) | Nanosocials: Open a campaign. Watch creators run it. | Nanosocials: Create a campaign. Watch creators run it. |

**Link fix while you're in there:** these buttons point to app.nanosocials.com, which lands a logged-out visitor on the sign-in screen. A new brand has no account to sign in to. Point every Create a campaign button to `https://app.nanosocials.com/signup` and keep LOG IN pointing to the sign-in page.

### 2. Budget dropdown on the contact form

**What the screen recording shows:** on /contact, the Target Budget field uses the browser's default dropdown. When it opens, the options sit in a plain white system box that clashes with the dark pixel interface, and the field loads with ₦500k to ₦1.5M already selected.

**Design changes:**

- Replace the native dropdown with a custom one styled like the SEND_MESSAGE.SH window: dark list background matching the cards, 2px white pixel border, the same font as the form labels, yellow fill on the hovered and selected option, same chevron. It must still work with the keyboard (arrow keys, Enter, Esc).
- Load with nothing selected and a placeholder that reads "Pick a range".
- Show the budget field only when "A brand" or "An agency" is selected.

**New options:**

| Current | New |
|---|---|
| ₦250k to ₦500k | Under ₦150,000 |
| ₦500k to ₦1.5M | ₦150,000 to ₦500,000 |
| ₦1.5M to ₦5M | ₦500,000 to ₦5M |
| ₦5M+ (Multi-Wave) | ₦5M+ and above |
| (none) | Not sure yet |

**Why the ranges move:** five G1 creators on a content campaign cost ₦150,000, or ₦161,250 with the 7.5% platform fee. The current list starts at ₦250k, so the smallest real campaigns have nowhere to click.

### 3. The clan section on /creators

**Current:**

> THIS IS A CLAN, NOT A QUEUE. People who build like you do. You are in.

The headline spends its energy on what the community isn't, and the subline doesn't give a creator anything to picture. Keep the THE CLAN label and both photo windows (Ninja Night and The Collaboratory). Swap the headline and subline for one of these.

**New:**

> PULL UP. YOUR PEOPLE ARE HERE. Somebody in here has fought the same bad lighting and second-guessed the same caption. Ask them anything.

### 4. "Become a Ninja" goes straight to the app

**Current:** both BECOME A NINJA buttons on /creators (the hero and the "Chosen for your craft. Ready?" block) open a "Become a graded Ninja" application form asking for name, handle, platform, niche and email.

**Change:**

- Delete the application modal.
- Link both buttons to `https://app.nanosocials.com/signup` in the same tab. Use /signup, since the app's root address drops a logged-out visitor on sign-in, which is the wrong first screen for someone new.
- **Developer:** if the signup page can take a creator flag in the link, use it so the creator account is preselected.
- Optional line under the button: "Create your account and link your socials once. That's the whole application."

The payout rates shown inside the modal (G1 ₦30,000 to G5 ₦120,000) already sit in the grade table on the same page, so nothing is lost.

**Tie up the other creator entry points so none of them ask for an application:**

- **Contact page, "I am representing: A creator":** hide the message form for this option and show one line plus a button. Line: "Ninjas join on the app. Takes a couple of minutes." Button: JOIN ON THE APP, linking to the same /signup address.
- **Contact page subline:** drop "or wanting to join our graded Ninjas" (full rewrite in part two, item 12).
- **FAQ on /about, "How do I get started?":** the answer ends with "Pick your path above", and there is no path above. New answer: "Brands: create a campaign and you can brief creators the same day. Creators: create your account at app.nanosocials.com/signup and link your socials." Make both parts links.

### 5. Remove the ≈₦45,000 card from pricing

On /brands, in the PRICING, PLAINLY block, delete the CONTENT CAMPAIGNS card (≈₦45,000, "Per creator, set by grade.") entirely.

- Rebalance the row to three equal cards: Traffic campaigns, Platform fee, Commitment.
- Keep the yellow outline on Commitment.
- Check that the SEE PRICING button in the /brands hero still scrolls to this block.

---

## Part two: other fixes from the site review

### Fix these first

These are accuracy problems that a brand, a journalist or an investor could catch.

**6. Homepage search mockup** (the BEYOND THE FEED section, window titled SEARCH: MAINSTACK V4). The numbers contradict the stats directly below them. In plain terms: the window shows two example posts, and their view counts can't both be true. The whole Mainstack campaign got 16,773 views across every creator. The first post in the window claims 16.7K views by itself, and the second claims another 8.2K. Together that's about 25,000, more than the entire campaign. Anyone who compares the window with the stats just below it will catch this.

**Fix:** delete the view and engagement numbers from both example posts.

**7. FAQ wording.** In the FAQ, change "A smaller, engaged audience can take you a long way." to "An audience that actually responds can take you a long way."

**8. Homepage, TRAFFIC CAMPAIGNS card: on hold, no change for now.** Keep "Best for sign-ups, downloads and sales." as it is. A new value proposition around sales is in the works, and the card and the FAQ answer "Does a campaign guarantee sales?" (currently "No") will be updated together once it's ready, so the site doesn't contradict itself.

### Copy and consistency

**9. /about hero:** "COLLABORATION ENGINE FOR AUDIENCE ATTENTION." becomes "COLLABORATION INFRASTRUCTURE FOR ATTENTION." so it matches the homepage, footer, and share previews.

**10. /about, OUR FOUNDATION (the four numbered blocks).** They read like an agency talking ("We help brands activate relevant creators...", "We coordinate how campaign content is distributed...") while the rest of the site tells brands they run it themselves. Swap the section heading and the four blocks for the copy below. Keep the layout, the OUR FOUNDATION label and the 01 to 04 numbering.

**Section heading.**

- Current: "MORE THAN FINDING CREATORS. WE MAKE CAMPAIGNS WORTH IT."
- New: "ONE BRIEF IN. A WALL OF CREATORS OUT."

**Block 01**

- Title: ONE BRIEF, MANY CREATORS.
- Body: "The old way was one big name and a fee. Here you write one brief, and many creators pick it up, each telling it in their own voice to people who already listen to them."

**Block 02**

- Title: EVERYONE POSTS IN THE SAME WINDOW.
- Body: "Twenty posts spread over two months disappear. Twenty in the same week get noticed, and they keep turning up when someone searches your name later."

**Block 03**

- Title: YOU HOLD THE CONTROLS.
- Body: "You set the brief, the budget and the posting date from your own dashboard. The engine matches creators to it and pays them when the work is in."

**Block 04**

- Title: EVERY CREATOR, MEASURED ON THEIR OWN.
- Body: "Views, comments, shares and clicks land per creator as they happen. Creators are graded on how people respond, with follower count weighted least, so your next campaign starts from what actually moved people."

**11. Contact page subline.**

- Current: "Whether you are launching a product drop, looking to activate 20 creators simultaneously, or wanting to join our 500 graded Ninjas — our campaign directors are ready."
- New: "Launching a product drop or putting 20 creators on one brief? Tell us what you need, and we'll reply within 24 hours."

This drops the dash and "campaign directors", a role Nano doesn't have. In the DIRECT_CHANNELS window, change RESPONSE SLA to REPLY TIME and "Mon–Fri: 9am – 6pm WAT" to "Monday to Friday, 9am to 6pm WAT".

**12. /brands:** "SAMPLE WAVE. ILLUSTRATIVE CREATORS." becomes "SAMPLE CAMPAIGN. ILLUSTRATIVE CREATORS." A brand on its first visit doesn't know what a wave is yet. In TWO WAYS TO RUN IT, the OR BOTH AT ONCE card repeats its own heading in the body; new body: "Attach a click pool to a content campaign and get the talk and the clicks from one launch."

**13. /creators closing block** repeats the hero subline word for word ("Get chosen for your craft, get real brand work, get paid."). New closing subline: "Create your account now. The next brief could have your name on it."

### Nice to have

**14. Homepage engagement comparison footnote.** The 1.59% figure is HypeAuditor's Instagram average for 2024, published in their State of Influencer Marketing 2025 report. Change the note to read "Instagram average for 2024, from HypeAuditor's State of Influencer Marketing 2025." so nobody reads it as a 2025 or 2026 number.
