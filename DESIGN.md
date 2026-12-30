# Design

The idea: a train journey through the sky. A red Indian railway coach floats in the clouds, and the sky goes from morning to bright noon, night and the next sunrise as you scroll. The stops are real places: Aligarh for school, Greater Noida for college, Noida for work.

## Colour

| Name          | Value     | Used for                                             |
| ------------- | --------- | ---------------------------------------------------- |
| Board yellow  | `#ffcb1f` | Sun, buttons, station boards, lit words              |
| Ink           | `#0a0f2c` | Text on yellow                                       |
| Coach red     | `#c4202c` | The coach only                                       |
| Kite colours  | pink `#ff8fbd`, orange, light blue | Kites and achievement tickets, nowhere else |
| White         | `#ffffff` | Text, clouds                                         |
| Sky           | gradients | Blue by day, navy at night. No purple or red         |

## Type

- **Archivo**, narrow and heavy: the name, the skills wall and the ring of words.
- **Shrikhand**: headings. It is drawn like hand-painted Indian shop signs.
- **Anek Latin**: everything you read. Its Hindi sister, Anek Devanagari, is on the station boards.

All are open source and served from this site.

## Motion

| Where      | What happens                                                              |
| ---------- | ------------------------------------------------------------------------- |
| Opening    | The letters land one by one while the coach glides in and kites go up     |
| First scroll | The camera swings around the coach, then the clouds close over it       |
| Mouse      | Clouds, coach and kites shift by depth                                    |
| Experience | The sun rises behind the heading. The coach rides the line and each station board flips down                |
| Projects   | A ring of screens turns around you, and the text changes with the project |
| One login  | The coach takes a request to the database and back, with the code at each stop |
| Skills     | Rows of words slide in until the main ones line up and light              |
| Achievements | Tickets are dealt onto the page                                         |
| Contact    | The skills circle the coach, and the sun rises under it                   |

- The camera move is 30 pictures on a canvas, loaded after the page. Phones load 15 smaller ones, and data saver loads none.
- With "reduce motion" on, the page opens finished, with nothing pinned.
- Scrolling is never locked, and all links work while things move.
