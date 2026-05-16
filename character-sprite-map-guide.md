# Character Sprite Map Guide

## File

```text
Output path: public/images/avatar_master_sheet.png
Format: PNG with transparency
Background: transparent
```

## Total Sprite Dimensions

```text
Total width: 1536px
Total height: 1152px
Columns: 8
Rows: 6
Total cells: 48
```

## Cell Size

```text
Cell width: 192px
Cell height: 192px
```

Each animation row has 8 frames. The CSS plays each row with `steps(8)`.

## Cell Indexing

Cell `0` is the top-left cell.

Cells count left to right, then top to bottom:

```text
Row 0: cells  0-7
Row 1: cells  8-15
Row 2: cells 16-23
Row 3: cells 24-31
Row 4: cells 32-39
Row 5: cells 40-47
```

## Action Row Map

```text
idle:    row 0, cells  0-7,   y = 0px
nod:     row 1, cells  8-15,  y = 192px
ponder:  row 2, cells 16-23,  y = 384px
laugh:   row 3, cells 24-31,  y = 576px
exclaim: row 4, cells 32-39,  y = 768px
glitch:  row 5, cells 40-47,  y = 960px
```

## Frame Coordinates

Use this grid for exact placement:

```text
cell  0: x=0px,    y=0px      idle frame 1
cell  1: x=192px,  y=0px      idle frame 2
cell  2: x=384px,  y=0px      idle frame 3
cell  3: x=576px,  y=0px      idle frame 4
cell  4: x=768px,  y=0px      idle frame 5
cell  5: x=960px,  y=0px      idle frame 6
cell  6: x=1152px, y=0px      idle frame 7
cell  7: x=1344px, y=0px      idle frame 8

cell  8: x=0px,    y=192px    nod frame 1
cell  9: x=192px,  y=192px    nod frame 2
cell 10: x=384px,  y=192px    nod frame 3
cell 11: x=576px,  y=192px    nod frame 4
cell 12: x=768px,  y=192px    nod frame 5
cell 13: x=960px,  y=192px    nod frame 6
cell 14: x=1152px, y=192px    nod frame 7
cell 15: x=1344px, y=192px    nod frame 8

cell 16: x=0px,    y=384px    ponder frame 1
cell 17: x=192px,  y=384px    ponder frame 2
cell 18: x=384px,  y=384px    ponder frame 3
cell 19: x=576px,  y=384px    ponder frame 4
cell 20: x=768px,  y=384px    ponder frame 5
cell 21: x=960px,  y=384px    ponder frame 6
cell 22: x=1152px, y=384px    ponder frame 7
cell 23: x=1344px, y=384px    ponder frame 8

cell 24: x=0px,    y=576px    laugh frame 1
cell 25: x=192px,  y=576px    laugh frame 2
cell 26: x=384px,  y=576px    laugh frame 3
cell 27: x=576px,  y=576px    laugh frame 4
cell 28: x=768px,  y=576px    laugh frame 5
cell 29: x=960px,  y=576px    laugh frame 6
cell 30: x=1152px, y=576px    laugh frame 7
cell 31: x=1344px, y=576px    laugh frame 8

cell 32: x=0px,    y=768px    exclaim frame 1
cell 33: x=192px,  y=768px    exclaim frame 2
cell 34: x=384px,  y=768px    exclaim frame 3
cell 35: x=576px,  y=768px    exclaim frame 4
cell 36: x=768px,  y=768px    exclaim frame 5
cell 37: x=960px,  y=768px    exclaim frame 6
cell 38: x=1152px, y=768px    exclaim frame 7
cell 39: x=1344px, y=768px    exclaim frame 8

cell 40: x=0px,    y=960px    glitch frame 1
cell 41: x=192px,  y=960px    glitch frame 2
cell 42: x=384px,  y=960px    glitch frame 3
cell 43: x=576px,  y=960px    glitch frame 4
cell 44: x=768px,  y=960px    glitch frame 5
cell 45: x=960px,  y=960px    glitch frame 6
cell 46: x=1152px, y=960px    glitch frame 7
cell 47: x=1344px, y=960px    glitch frame 8
```

## Drawing Notes

Keep the avatar centered inside every 192px cell.

Recommended safe area:

```text
Visible character max width: about 150-170px
Visible character max height: about 150-170px
Transparent padding: about 11-21px on each side
```

This padding prevents the avatar from visually jumping when switching actions.

## Action Notes

```text
idle: calm breathing or subtle stillness
nod: small vertical agreement motion
ponder: slight tilt or thinking pose
laugh: soft bounce or squash
exclaim: bright alert or surprised pose
glitch: weird flicker, offset, or odd expression
```

Frame 1 and frame 8 should loop cleanly for each row.
