Round 4 for your piece. A new critic with fresh context judged the integrated round 3. Its verdict and gaps are in /tmp/gauntlet/critique-r3/buildings.md with screenshots in /tmp/gauntlet/critique-r3/buildings/ . Read it in full and look at its screenshots.

First bring your worktree up to the integrated round 3: `git merge openspec/port-to-medford` (head 08f50ad). Rebuild the bundle after merging rather than resolving app.js by hand.

Then fix the biggest gap the critic names, the items it calls broken, and as many further gaps as you can do well. Same rules as /tmp/gauntlet/BRIEF.md, same ownership, shared-file edits small and marked. If the critic asks for something the rules forbid, say so instead of doing it. Retake matched captures, keep every check green, commit locally, and report with worker_done: commits, what you changed for each gap, capture folder, frame times, shared-file edits, and what still loses. Another fresh critic will judge the result.

Lead's note:
Lead ruling for round 4 on sign lettering. signs.json.gz has no screen for personal names, and my ruling was: business names only, never a person's name. Add a screen in medford_walk/signs.py with a test:
- Drop any name that carries a personal title or credential (Dr., DMD, DDS, MD, Esq., Atty and the like), for example "Dr. Isabelle Jaillet, DMD".
- Drop any name that is only a person's given name and surname with nothing else.
- A trade name that contains a name (for example "Bob's Italian Foods", "Maria Fabiano Realty", a named library or hall) stays: it is what the storefront itself is called.
- A dropped record keeps a plain board. Record the count dropped in the file's "about" text.
