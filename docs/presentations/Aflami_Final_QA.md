# Aflami: expected questions for the final presentation

Prof. Adeeb's list (December 3), with a 30-second answer for each. The member who built that part answers it; the Show line names the slide to open while answering.

## 1. Why don't FILMD, or Backstage plus WhatsApp, suffice?

**Answers:** Abdullah  
**Show:** Literature table and comparison slides

Each covers one part. Backstage covers casting only; the team, the tasks and the credits then go back to WhatsApp, and the credits are retyped from memory. FILMD is the closest, but it is English, UK-focused and paid, and it is not built for a student short film. Aflami's difference is one record: the accepted application becomes the membership, which owns the tasks and becomes the approved credit, in Arabic, for student teams. Our evaluation must prove that this helps.

## 2. Did you verify the need with real users?

**Answers:** Abdullah  
**Show:** Data gathering slide; evaluation plan slide

Not yet, and we say so plainly. This semester went to the requirements and the design, and we chose to test the need with real teams using a working version, not with opinions about an idea. Our evidence so far is 18 recorded searches, which found real Saudi audition posts, and 13 products we reviewed. In CPIT-499, two real filmmaker teams use Aflami for their own film in weeks 10 to 12; we measure completion, errors and satisfaction (SUS), and if both teams do not publish their film page, version 1 has not met the need.

*If you interview student filmmakers before the presentation, answer with what they said and what it changed, and point to the interviews slide.*

## 3. How will you attract the first users?

**Answers:** Abdullah  
**Show:** Problem slide (who it affects); evaluation plan slide; risk R-06

Through student filmmakers and university film clubs, our first planned users. We contact teams before CPIT-499 starts and confirm two evaluation teams in its first weeks, with a third team in reserve. After that, the product spreads through its own links: every casting call and every published film page has a public link that teams share on social media, and visitors can watch a film without an account.

## 4. Why a website, not a mobile app? And why YouTube?

**Answers:** Anas  
**Show:** Backup slide 1 (architecture); risks R-16 and R-17

A web app runs on phones and computers with nothing to install, and every screen is designed for a 360-pixel phone first, so a team member can open a casting link straight from WhatsApp. One code base also fits two people and one semester. YouTube: films are large, and our free storage of 1 GB cannot hold them. YouTube streams them for free, where filmmakers already publish, and Aflami checks the link when the film page is published.

## 5. How do you protect the script and personal data (PDPL)?

**Answers:** Anas  
**Show:** SD-4 slide; backup slide 2 (script and personal data: NFR-PRV-01 to 05, NFR-SEC-01 and 05, SRS 3.7)

The script opens only for the project's active members, through a link that expires in 15 minutes and is made after the permission check. Public pages show names, roles and credits, never emails, and an application is seen only by the applicant, the owner and the managers. For the Personal Data Protection Law, we collect only what we need, users accept the privacy policy at sign-up, and their data is deleted on request. Passwords are salted hashes, and the daily backup is encrypted in a private repository.

## 6. Is one semester enough for two people to build the 16 Must use cases?

**Answers:** Anas  
**Show:** Plan and timeline slide; risks R-01, R-02 and R-04

It is tight, so we planned for it. Fifteen of our sixteen main use cases are Must; the rating is Should. Each of us owns modules: I build accounts, permissions and projects in weeks 1 to 4, and Abdullah builds casting to the film page in weeks 3 to 7. We build the whole journey thinly first, then deepen it, and Should features wait until it works. The permission prototype tests the hardest part in week 1, and the design is complete, so CPIT-499 is for building, not deciding.

## Other likely questions

| Question | Short answer | Answers |
| --- | --- | --- |
| Is Aflami the first platform of its kind? | No. Casting, tasks and credits each exist, and FILMD and InteScene link some of them. Our contribution is the connected, Arabic-first journey for student and independent short-film teams. | Abdullah |
| What about AI? | The AI drafts from the script are Should features, confirmed by Prof. Adeeb: a person approves every draft, the script is sent only after the owner agrees, and they are built after the Must journey works. | Anas |
| What if an evaluation team does not finish? | We report the steps it finished, and the reserve team takes its place. | Abdullah |
| Why does a credit copy the name and role? Is that against 3NF? | It is a deliberate snapshot: once approved, the credit keeps what the team approved, even if a member later changes their name or role. | Anas |
