# Design

The idea: a train journey through the sky. A red Indian railway coach floats in the clouds, and the sky changes from day to sunset, night and dawn as you scroll. The stops are real places: Aligarh for school, Greater Noida for college, Noida for work.

## Colour

| Name          | Value     | Used for                                             |
| ------------- | --------- | ---------------------------------------------------- |
| Board yellow  | `#ffcb1f` | Buttons, station boards, lit words                   |
| Ink           | `#0a0f2c` | Text on yellow                                       |
| Coach red     | `#c4202c` | The coach only                                       |
| White         | `#ffffff` | Text, clouds                                         |
| Sky           | gradients | Day blue, sunset purple to red, night navy, dawn     |

## Type

Archivo does everything. It has a width setting, so one font gives the narrow poster letters of the name and the wide letters that circle the coach. The Hindi on the station boards is Anek Devanagari. Both are open source and served from this site.

## Motion

| Where      | What happens                                                              |
| ---------- | ------------------------------------------------------------------------- |
| Opening    | The letters land one by one while the coach glides in                     |
| First scroll | The camera swings around the coach, then the clouds close over it       |
| Experience | The coach rides the line and each station board flips down                |
| Projects   | A ring of screens turns around you, and the text changes with the project |
| Skills     | Rows of words slide in until the main ones line up and light              |
| Contact    | The skills circle the coach at dawn                                       |

- The camera move is 30 pictures on a canvas, loaded after the page. Phones load 15 smaller ones, and data saver loads none.
- With "reduce motion" on, the page opens finished, with nothing pinned.
- Scrolling is never locked, and all links work while things move.
