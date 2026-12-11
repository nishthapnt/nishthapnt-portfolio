// Nishtha's resume. All content comes from src/data/portfolio.ts (via data.json),
// the same source as the website. Edit the words there, then: npm run resume
#let d = json("data.json")
#let p = d.profile
#let phone = "+91 8273309668"

#set document(title: p.name + ", Resume", author: p.name)
#set page(paper: "us-letter", margin: (x: 0.5in, y: 0.45in))
#set text(font: "New Computer Modern", size: 10pt)
#set par(justify: true, leading: 0.52em, spacing: 0.6em)
#set list(indent: 3pt, body-indent: 5pt, spacing: 0.5em, marker: [•])

#let sentence(s) = if s.ends-with(".") { s } else { s + "." }
#let title-case(s) = s.split(" ").map(w => upper(w.first()) + w.slice(w.first().len())).join(" ")

#let section(title) = {
  v(7pt)
  block(below: 4pt, text(size: 12pt, smallcaps(title)))
  line(length: 100%, stroke: 0.5pt)
  v(-1pt)
}
#let row(lhs, rhs) = block(above: 7pt, below: 3pt,
  grid(columns: (auto, 1fr), column-gutter: 12pt, lhs, align(right, rhs)))
#let bullets(items) = block(above: 4pt, list(..items.map(i => sentence(i))))

// header
#align(center)[
  #text(size: 22pt, p.name)
  #v(-6pt)
  #p.location | #phone | #link("mailto:" + p.email, p.email) \
  #link(p.github)[GitHub] | #link(p.linkedin)[LinkedIn] | #link(p.website)[Portfolio]
]

#section("Summary")
#p.summary

#section("Technical Skills")
#for g in d.skillGroups {
  block(above: 4pt, below: 4pt)[*#g.title:* #g.skills.join(", ")]
}

#section("Experience")
#for job in d.experience {
  row(strong(job.role), job.period)
  block(above: 0pt, below: 0pt, emph(job.company))
  bullets(job.points)
}

#section("Projects")
#for pr in d.projects {
  row(
    [#link(pr.link, underline(offset: 2pt, strong(pr.title))): *#title-case(pr.kind)*],
    // the first six tags; the site shows them all
    text(hyphenate: false, emph(pr.tags.slice(0, calc.min(6, pr.tags.len())).join(", "))),
  )
  bullets(pr.points)
}

#section("Achievements")
#let a = d.achievement
#row(strong(a.title + ": " + a.place), a.year)
#block(above: 0pt, below: 0pt, emph(a.project))
#bullets(a.points)

#section("Education")
#for e in d.education {
  row(strong(e.school), e.period)
  block(above: 0pt, below: 0pt, e.degree)
}
