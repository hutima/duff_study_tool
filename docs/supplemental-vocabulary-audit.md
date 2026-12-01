# Supplemental vocabulary audit — December 1, 2026

The loaded inventory contains 636 chapter/alphabet cards, 4,846 bonus vocabulary
cards in 25 advanced decks, and 1,008 vocabulary-form cards in 89 supplemental
decks. Grammar/morphology questions are separate and are not counted here.

The bonus inventory has **no standard chapter headword duplicates**. The check
uses NFC Greek and the leading lemma before comma-separated dictionary metadata.
A secondary manual check ignoring accents/case and slash alternatives also found
no chapter overlap. Never use accent removal alone to merge Greek words:
`ἕκτος` (sixth) and `ἐκτός` (outside), for example, are different words.

There are 145 supplemental entries whose leading headword matches a chapter
entry. These are not 145 new lexical roots:

| Exercise | Matching entries | Reason to retain |
| --- | ---: | --- |
| Principal-part flip decks (second aorist, liquid future, passive, perfect, μι verbs) | 112 | Each tests another tense/stem; several principal parts intentionally have the same present root. |
| Conjugation, declension and pronoun paradigms | 30 | A lexical headword reappears as one grammatical form in a complete paradigm, with person/case/gender information. |
| Indefinite constructions | 3 | `ὅς`, `ὅπου`, `ὅτε` introduce contrast with `ὅς ἄν`, `ὅπου ἄν`, `ὅταν`. |

No vocabulary or saved identities were deleted. Bare vocabulary recognition,
parsing an inflected form, and recalling a principal part are distinct exercises;
collapsing them by spelling would change what mastery means. Existing derived
principal-part cards already share their chapter root's progress via
`progressCardId` while keeping individual face identities for deck/retention
tracking. Standalone supplemental exercises retain their own exercise history.

Some bonus entries also look alike because proper names and ordinary words are
separate lexical entries (e.g. `στέφανος` / `Στέφανος`), or because of spelling
variants. This audit does not automatically merge homographs or proper names.
The regression test checks the deployed script inventory, rather than an
outdated list, and preserves meaningful same-root exercises.
